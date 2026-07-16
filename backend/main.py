from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
import shutil
import uuid
from typing import Dict
from fastapi import BackgroundTasks

from ocr_utils import process_document

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "temp_uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# In-memory task tracker
# In production, use a database or Redis
TASKS: Dict[str, dict] = {}

ALLOWED_TYPES = ["application/pdf", "image/jpeg", "image/png"]
MAX_SIZE = 10 * 1024 * 1024 # 10MB

@app.get("/")
def read_root():
    return {"message": "Hello, FastAPI is running!"}

from ai_parser import parse_medical_text_to_json

def background_process_file(task_id: str, filepath: str):
    try:
        text = process_document(filepath)
        structured_data = parse_medical_text_to_json(text)
        TASKS[task_id] = {"status": "completed", "data": structured_data, "text": text}
    except Exception as e:
        TASKS[task_id] = {"status": "error", "error": str(e)}

@app.post("/upload")
async def upload_file(background_tasks: BackgroundTasks, file: UploadFile = File(...)):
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
    TASKS[task_id] = {"status": "processing", "text": None}
    
    background_tasks.add_task(background_process_file, task_id, temp_filepath)
        
    return {"message": "File uploaded successfully", "task_id": task_id}

@app.get("/task/{task_id}")
async def get_task_status(task_id: str):
    task = TASKS.get(task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task
