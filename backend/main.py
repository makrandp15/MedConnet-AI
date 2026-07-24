from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
import os
import shutil
import uuid
from typing import Dict
from fastapi import BackgroundTasks
from sqlalchemy.orm import Session

from database import engine, get_db
import models
from auth import router as auth_router
from dependencies import get_current_user, get_optional_current_user
from typing import Optional

# Removed models.Base.metadata.create_all(bind=engine) since we are using Alembic

from ocr_utils import process_document

app = FastAPI()
app.include_router(auth_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "temp_uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Removed in-memory task tracker

ALLOWED_TYPES = ["application/pdf", "image/jpeg", "image/png"]
MAX_SIZE = 10 * 1024 * 1024 # 10MB

@app.get("/")
def read_root():
    return {"message": "Hello, FastAPI is running!"}

from ai_parser import parse_medical_text_to_json

def background_process_file(task_id: str, filepath: str, user_id: Optional[int] = None):
    db = next(get_db())
    try:
        text = process_document(filepath)
        structured_data = parse_medical_text_to_json(text)
        
        task = db.query(models.Task).filter(models.Task.id == task_id).first()
        if task:
            task.status = "completed"
            task.text = text
            # task.data will be assigned after report is created
            
            # Save into relational tables
            patient_data = structured_data.get("patient", {})
            report_title = patient_data.get("reportType", "Medical Report")
            if not report_title:
                report_title = "Medical Report"
                
            new_report = models.Report(
                user_id=user_id,
                title=report_title
            )
            db.add(new_report)
            db.flush() # get new_report.id
            
            new_extraction = models.ReportExtraction(
                report_id=new_report.id,
                raw_text=text,
                ocr_confidence=None
            )
            db.add(new_extraction)
            
            for res in structured_data.get("results", []):
                new_result = models.TestResult(
                    report_id=new_report.id,
                    biomarker_name=res.get("name"),
                    measured_value=res.get("value"),
                    unit=res.get("unit"),
                    reference_range=res.get("range"),
                    status_flag=res.get("status")
                )
                db.add(new_result)
                
            anomalies = {
                "mostImportantFinding": structured_data.get("mostImportantFinding"),
                "terms": structured_data.get("terms", [])
            }
            new_analysis = models.AiAnalysis(
                report_id=new_report.id,
                summary=structured_data.get("summary"),
                detected_anomalies=anomalies,
                recommendations=structured_data.get("recommendations", [])
            )
            db.add(new_analysis)
            
            structured_data["report_id"] = new_report.id
            task.data = structured_data
            
            db.commit()
    except Exception as e:
        task = db.query(models.Task).filter(models.Task.id == task_id).first()
        if task:
            task.status = "error"
            task.error = str(e)
            db.commit()
    finally:
        db.close()

@app.post("/upload")
async def upload_file(background_tasks: BackgroundTasks, file: UploadFile = File(...), db: Session = Depends(get_db), current_user: Optional[models.User] = Depends(get_optional_current_user)):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=400, detail="Invalid file type. Only PDF, JPG, and PNG are allowed.")
    
    # Check file size
    file.file.seek(0, 2)
    file_size = file.file.tell()
    file.file.seek(0)
    
    if file_size > MAX_SIZE:
        raise HTTPException(status_code=400, detail="File size must be less than 10MB.")
        
    file_extension = os.path.splitext(file.filename)[1]
    temp_filename = f"{uuid.uuid4()}{file_extension}"
    temp_filepath = os.path.join(UPLOAD_DIR, temp_filename)
    
    with open(temp_filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    task_id = str(uuid.uuid4())
    
    user_id = current_user.id if current_user else None
    new_task = models.Task(id=task_id, status="processing", user_id=user_id)
    db.add(new_task)
    db.commit()
    
    background_tasks.add_task(background_process_file, task_id, temp_filepath, user_id)
        
    return {"message": "File uploaded successfully", "task_id": task_id}

@app.get("/task/{task_id}")
async def get_task_status(task_id: str, db: Session = Depends(get_db)):
    task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    return {
        "status": task.status,
        "text": task.text,
        "data": task.data,
        "error": task.error
    }

@app.post("/api/tasks/{task_id}/claim")
async def claim_task(task_id: str, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    if task.user_id is not None and task.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Task already claimed by another user")
        
    task.user_id = current_user.id
    
    # Claim the report if it exists
    if task.data and "report_id" in task.data:
        report = db.query(models.Report).filter(models.Report.id == task.data["report_id"]).first()
        if report:
            report.user_id = current_user.id
    
    db.commit()
    return {"message": "Task and report successfully claimed"}

@app.get("/api/reports")
async def get_user_reports(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    # Find all tasks belonging to the user that have a completed status and data
    tasks = db.query(models.Task).filter(
        models.Task.user_id == current_user.id,
        models.Task.status == "completed"
    ).all()
    
    reports = []
    for task in tasks:
        if task.data:
            report_data = task.data
            reports.append({
                "task_id": task.id,
                "title": report_data.get("patient", {}).get("reportType", "Medical Report"),
                "date": report_data.get("patient", {}).get("date", "Unknown Date"),
                "summary": report_data.get("summary", ""),
                "extractedData": report_data,
                "extractedText": task.text
            })
            
    # Reverse so newest are first (or sort by database created_at if we joined, but this is simple)
    return list(reversed(reports))

