from pydantic import BaseModel
from typing import List, Optional

class UserCreate(BaseModel):
    username: str

class UserResponse(BaseModel):
    id: int
    username: str
    xp: int

    class Config:
        orm_mode = True

class PaperCreate(BaseModel):
    paper_code: str
    paper_type: str

class PaperResponse(BaseModel):
    id: int
    paper_code: str
    paper_type: str

    class Config:
        orm_mode = True

class DocumentResponse(BaseModel):
    id: int
    document_type: str
    filename: str

    class Config:
        orm_mode = True

class QuestionResponse(BaseModel):
    text: str
    options: Optional[List[str]] = None
    level: int
    question_type: str # MCQ, Case, ConstructedResponse

class GradeResponse(BaseModel):
    is_correct: bool
    xp_awarded: int
    technical_breakdown: str
    examiners_warning: str
