import os
from fastapi import APIRouter, HTTPException, UploadFile, File, status
from fastapi.responses import JSONResponse
from .schemas import QueryRequest, UserCreate, UserLogin
from .services.rag_service import  RAGService
from .services.embedding_service import EmbeddingService
from .models import FileModel, User
from .database.db import get_db
from sqlalchemy.orm import Session
from fastapi import Depends

router = APIRouter()



@router.post("/ask")
async def ask(request: QueryRequest) -> JSONResponse:
    try:
        query = request.query
        if not query:
            raise ValueError("Missing 'query' in request body.")
        state = {"question": query}
        rag_service = RAGService()
        graph = rag_service.build_graph()
        result = graph.invoke(state)
        print(result)
        return {"result": result["answer"]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@router.post("/create-embeddings")
async def embeddings(file: UploadFile = File(...)):
    try:
        # Ensure the directory exists
        save_dir = "static/docs"
        os.makedirs(save_dir, exist_ok=True)
        
        # Save the uploaded file only if it doesn't exist
        file_path = os.path.join(save_dir, file.filename)
        if not os.path.exists(file_path):
            with open(file_path, "wb") as f:
                content = await file.read()
                f.write(content)
        # else:  # Optionally, you can return a message if you want
        #     return {"result": "File already exists.", "file_path": file_path}
        
        embedding_service = EmbeddingService()
        result = await embedding_service.create_embeddings(file_path)
        return {"result": result, "file_path": file_path}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    


@router.post("/create-embeddings-batch")
async def create_embeddings_batch():
    try:
        # Path to the docs folder
        docs_folder = "static/docs"
        if not os.path.exists(docs_folder):
            raise HTTPException(status_code=404, detail="Docs folder not found.")

        embedding_service = EmbeddingService()
        results = []
        for filename in os.listdir(docs_folder):
            file_path = os.path.join(docs_folder, filename)
            if os.path.isfile(file_path):
                result = await embedding_service.create_embeddings(file_path)
                results.append({"file": filename, "result": result})

        return {"status": "success", "results": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))



@router.get("/files")
def get_files(db: Session = Depends(get_db)):
    files = db.query(FileModel).all()
    return [
        {
            "id": f.id,
            "name": f.name,
            "size": f.size,
            "type": f.type,
            "status": f.status,
            "filepath": f.filepath,
            "last_updated": f.last_updated,
        }
        for f in files
    ]



@router.post("/signup", status_code=status.HTTP_201_CREATED)
def signup(user: UserCreate, db: Session = Depends(get_db)):
    # Check if user already exists
    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered.")
    new_user = User(name=user.name, email=user.email, role=user.role, department=user.department)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"id": new_user.id, "name": new_user.name, "email": new_user.email, "role": new_user.role, "department": new_user.department}

@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()
    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid email.")
    return {"id": db_user.id, "name": db_user.name, "email": db_user.email, "role": db_user.role, "department": db_user.department}

@router.get("/users")
def get_users(db: Session = Depends(get_db)):
    users = db.query(User).all()
    return [
        {
            "id": u.id,
            "name": u.name,
            "email": u.email,
            "role": u.role,
            "department": u.department
        }
        for u in users
    ]