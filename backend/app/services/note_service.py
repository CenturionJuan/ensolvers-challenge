from sqlalchemy.orm import Session
from app.repositories.note_repository import NoteRepository
from app.schemas.note import NoteCreate, NoteUpdate

class NoteService:
    def __init__(self, db: Session):
        self.repository = NoteRepository(db)

    def create_note(self, note: NoteCreate):
        return self.repository.create(note)

    def get_notes(self, archived: bool = False):
        if archived:
            return self.repository.get_archived()
        return self.repository.get_active()

    def update_note(self, note_id: int, note_data: NoteUpdate):
        return self.repository.update(note_id, note_data)

    def delete_note(self, note_id: int):
        return self.repository.delete(note_id)