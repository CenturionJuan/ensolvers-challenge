from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class NoteCreate(BaseModel):
    title: str
    content: str

class NoteUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    is_archived: Optional[bool] = None

class NoteResponse(NoteCreate):
    id: int
    is_archived: bool
    updated_at: datetime

    class Config:
        from_attributes = True