from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

# Importamos desde la nueva carpeta data
from data.database import SessionLocal, engine, Base
from repositories.user_repository import UserRepository
from services.user_service import UserService
from schemas.user_schema import UserCreate, UserResponse
from external.joke_service import get_random_joke
# from ..data.database import SessionLocal, engine, Base

# from ..repositories.user_repository import UserRepository
# from ..services.user_service import UserService
# from ..schemas.user_schema import UserCreate, UserResponse
# from ..external.joke_service import get_random_joke


# Crear tablas
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Proyecto Fullstack",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependencia DB
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Dependencia Service
def get_user_service(db: Session = Depends(get_db)):
    repo = UserRepository(db)
    service = UserService(repo)
    return service

# --- Endpoints externos ---
@app.get("/external/joke")
def joke():
    return get_random_joke()

# --- CRUD Users ---
@app.post("/users", response_model=UserResponse)
def create_user(user: UserCreate, service: UserService = Depends(get_user_service)):
    return service.create_user(user.dict())

@app.get("/users", response_model=list[UserResponse])
def read_users(service: UserService = Depends(get_user_service)):
    return service.list_users()

@app.get("/users/{user_id}", response_model=UserResponse)
def read_user(user_id: str, service: UserService = Depends(get_user_service)):
    user = service.get_user(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

@app.delete("/users/{user_id}")
def delete_user(user_id: str, service: UserService = Depends(get_user_service)):
    user = service.delete_user(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "User deleted"}