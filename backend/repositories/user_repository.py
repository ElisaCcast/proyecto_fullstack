from sqlalchemy.orm import Session
from models.user_model import User

class UserRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(self, user_data: dict):
        user = User(**user_data)
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user

    def get_all(self):
        return self.db.query(User).all()

    def get_by_id(self, user_id):
        return self.db.query(User).filter(User.id == user_id).first()

    def delete(self, user_id):
        user = self.get_by_id(user_id)
        if user:
            self.db.delete(user)
            self.db.commit()
        return user