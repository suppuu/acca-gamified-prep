from sqlalchemy import Column, Integer, String, Text, ForeignKey, Enum
from sqlalchemy.orm import relationship
import enum
from database import Base

class PaperType(str, enum.Enum):
    KNOWLEDGE = "KNOWLEDGE"
    SKILLS = "SKILLS"
    PROFESSIONAL = "PROFESSIONAL"

class DocumentType(str, enum.Enum):
    SYLLABUS = "Syllabus"
    STUDY_TEXT = "Study Text"
    REVISION_KIT = "Revision Kit"
    EXAMINER_REPORT = "Examiner's Reports"

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    xp = Column(Integer, default=0)
    
    papers = relationship("UserPaper", back_populates="user")
    progress = relationship("UserProgress", back_populates="user")

class UserPaper(Base):
    __tablename__ = "user_papers"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    paper_code = Column(String, index=True) # e.g., 'FA', 'PM', 'SBR'
    paper_type = Column(String) # KNOWLEDGE, SKILLS, PROFESSIONAL
    
    user = relationship("User", back_populates="papers")
    documents = relationship("Document", back_populates="paper")
    progress = relationship("UserProgress", back_populates="paper")

class Document(Base):
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)
    paper_id = Column(Integer, ForeignKey("user_papers.id"))
    document_type = Column(String)
    filename = Column(String)
    content = Column(Text) # Extracted text or path to file
    
    paper = relationship("UserPaper", back_populates="documents")

class UserProgress(Base):
    __tablename__ = "user_progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    paper_id = Column(Integer, ForeignKey("user_papers.id"))
    current_level = Column(Integer, default=1)
    correct_in_row = Column(Integer, default=0)
    wrong_in_row = Column(Integer, default=0)
    
    user = relationship("User", back_populates="progress")
    paper = relationship("UserPaper", back_populates="progress")
