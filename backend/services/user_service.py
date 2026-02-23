from passlib.hash import bcrypt

class UserService:
    def __init__(self, user_repo):
        self.repo = user_repo

    def create_user(self, user_data):
        # Hash de password antes de guardar
        user_data["password"] = bcrypt.hash(user_data["password"])
        return self.repo.create(user_data)

    def list_users(self):
        return self.repo.get_all()

    def get_user(self, user_id):
        return self.repo.get_by_id(user_id)

    def delete_user(self, user_id):
        return self.repo.delete(user_id)