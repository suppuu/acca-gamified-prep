from fastapi import FastAPI, Depends, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

import models
import schemas
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="ACCA Exam Prep API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the ACCA Gamified Exam Preparation Platform API"}

@app.post("/users/", response_model=schemas.UserResponse)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = models.User(username=user.username)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.post("/users/{user_id}/papers/", response_model=schemas.PaperResponse)
def add_paper_to_user(user_id: int, paper: schemas.PaperCreate, db: Session = Depends(get_db)):
    db_paper = models.UserPaper(user_id=user_id, paper_code=paper.paper_code, paper_type=paper.paper_type)
    db.add(db_paper)
    db.commit()
    db.refresh(db_paper)
    return db_paper

@app.post("/papers/{paper_id}/documents/")
def upload_document(paper_id: int, document_type: str, file: UploadFile = File(...), db: Session = Depends(get_db)):
    # In a real app, read file.file and process with Gemini
    content = f"Mocked content for {file.filename}"
    db_doc = models.Document(paper_id=paper_id, document_type=document_type, filename=file.filename, content=content)
    db.add(db_doc)
    db.commit()
    db.refresh(db_doc)
    return {"message": "Document uploaded successfully", "id": db_doc.id}

@app.get("/papers/{paper_id}/question", response_model=schemas.QuestionResponse)
def get_adaptive_question(paper_id: int, db: Session = Depends(get_db)):
    # Mocked adaptive question generation
    paper = db.query(models.UserPaper).filter(models.UserPaper.id == paper_id).first()
    if not paper:
        raise HTTPException(status_code=404, detail="Paper not found")
    
    if paper.paper_type == "KNOWLEDGE":
        return schemas.QuestionResponse(
            text="Which of the following is a primary qualitative characteristic of financial information?",
            options=["Relevance", "Timeliness", "Understandability", "Comparability"],
            level=1,
            question_type="MCQ"
        )
    return schemas.QuestionResponse(
        text="Explain the ethical implications for the auditor in the given scenario.",
        level=3,
        question_type="ConstructedResponse"
    )

@app.post("/evaluate", response_model=schemas.GradeResponse)
def evaluate_answer(answer: str):
    # Mocked evaluation
    return schemas.GradeResponse(
        is_correct=True,
        xp_awarded=50,
        technical_breakdown="The answer correctly identifies ISA 200 requirements regarding professional skepticism.",
        examiners_warning="Many students forget to apply the ethical threat to the specific scenario provided."
    )
