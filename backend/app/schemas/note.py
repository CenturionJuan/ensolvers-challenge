from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class CategoryBase(BaseModel):
    name: str

class CategoryResponse(CategoryBase):
    id: int
    class Config:
        from_attributes = True

class NoteCreate(BaseModel):
    title: str
    content: str
    categories: List[str] = []

class NoteUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    is_archived: Optional[bool] = None
    categories: Optional[List[str]] = None

class NoteResponse(BaseModel):
    id: int
    title: str
    content: str
    is_archived: bool
    updated_at: datetime
    categories: List[CategoryResponse] = []

    class Config:
        from_attributes = True