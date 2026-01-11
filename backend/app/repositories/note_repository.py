from sqlalchemy.orm import Session
from app.models.note import Note, Category
from app.schemas.note import NoteCreate, NoteUpdate

class NoteRepository:
    def __init__(self, db: Session):
        self.db = db

    def _get_or_create_categories(self, category_names: list[str]):
        categories = []
        for name in category_names:
            category = self.db.query(Category).filter(Category.name == name).first()
            if not category:
                category = Category(name=name)
                self.db.add(category)
                self.db.commit()
                self.db.refresh(category)
            categories.append(category)
        return categories

    def create(self, note: NoteCreate):
        db_note = Note(title=note.title, content=note.content)
        if note.categories:
            db_note.categories = self._get_or_create_categories(note.categories)
        self.db.add(db_note)
        self.db.commit()
        self.db.refresh(db_note)
        return db_note

    def get_all(self):
        return self.db.query(Note).all()

    def get_active(self):
        return self.db.query(Note).filter(Note.is_archived == False).all()

    def get_archived(self):
        return self.db.query(Note).filter(Note.is_archived == True).all()
    
    def get_by_category(self, category_name: str):
        return self.db.query(Note).join(Note.categories).filter(Category.name == category_name, Note.is_archived == False).all()

    def update(self, note_id: int, note_data: NoteUpdate):
        db_note = self.db.query(Note).filter(Note.id == note_id).first()
        if not db_note: return None
        
        update_data = note_data.dict(exclude_unset=True)
        if "categories" in update_data:
            category_names = update_data.pop("categories")
            db_note.categories = self._get_or_create_categories(category_names)

        for key, value in update_data.items():
            setattr(db_note, key, value)
        self.db.add(db_note)
        self.db.commit()
        self.db.refresh(db_note)
        return db_note

    def delete(self, note_id: int):
        db_note = self.db.query(Note).filter(Note.id == note_id).first()
        if db_note:
            self.db.delete(db_note)
            self.db.commit()
            return True
        return False