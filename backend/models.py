from sqlalchemy import Column, String, Text, Integer, Date, DateTime, Numeric, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.sql import func
from database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    is_active = Column(Integer, default=1)
    created_at = Column(DateTime, default=func.now())
    
    profile = relationship("UserProfile", back_populates="user", uselist=False)
    reports = relationship("Report", back_populates="user")
    tasks = relationship("Task", back_populates="user")

class UserProfile(Base):
    __tablename__ = "user_profiles"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True)
    first_name = Column(String(100))
    last_name = Column(String(100))
    date_of_birth = Column(Date)
    gender = Column(String(50))
    
    user = relationship("User", back_populates="profile")

class Task(Base):
    __tablename__ = "tasks"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    status = Column(String, index=True)
    text = Column(Text, nullable=True)
    data = Column(JSONB, nullable=True)
    error = Column(String, nullable=True)

    user = relationship("User", back_populates="tasks")

class Report(Base):
    __tablename__ = "reports"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    title = Column(String(255))
    report_date = Column(Date)
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())

    user = relationship("User", back_populates="reports")

class ReportExtraction(Base):
    __tablename__ = "report_extractions"
    id = Column(Integer, primary_key=True, index=True)
    report_id = Column(Integer)
    raw_text = Column(Text)
    ocr_confidence = Column(Numeric(5, 2))
    extracted_at = Column(DateTime, default=func.now())

class TestResult(Base):
    __tablename__ = "test_results"
    id = Column(Integer, primary_key=True, index=True)
    report_id = Column(Integer)
    biomarker_name = Column(String(100))
    measured_value = Column(String(100))
    unit = Column(String(50))
    reference_range = Column(String(100))
    status_flag = Column(String(50))
    created_at = Column(DateTime, default=func.now())

class AiAnalysis(Base):
    __tablename__ = "ai_analyses"
    id = Column(Integer, primary_key=True, index=True)
    report_id = Column(Integer)
    summary = Column(Text)
    detected_anomalies = Column(JSONB)
    recommendations = Column(JSONB)
    analyzed_at = Column(DateTime, default=func.now())

