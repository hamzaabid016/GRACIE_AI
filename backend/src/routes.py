import os
from datetime import date

from fastapi import APIRouter, HTTPException, UploadFile, File, Depends, status, Path, Form
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

from .schemas import QueryRequest, UserCreate, UserLogin, InviteTeamMember
from .services.rag_service import  RAGService
from .services.embedding_service import EmbeddingService
from .models import FileModel, User
from .database.db import get_db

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
        return {"result": result["answer"]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@router.post("/create-embeddings")
async def embeddings(
    type: str = Form(),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)):
    try:
        # Ensure the directory exists
        save_dir = "static/docs"
        os.makedirs(save_dir, exist_ok=True)
        
        filename = file.filename
        file_path = os.path.join(save_dir, filename)
        # Save the uploaded file only if it doesn't exist
        file_path = os.path.join(save_dir, file.filename)
        if not os.path.exists(file_path):
            with open(file_path, "wb") as f:
                content = await file.read()
                f.write(content)
            size = len(content)
            status_value = "active"
            new_file = FileModel(
                name=filename,
                size=size,
                type=type,
                status=status_value,
                filepath=file_path,
            )
            db.add(new_file)
            db.commit()
            db.refresh(new_file)
            embedding_service = EmbeddingService()
            result = await embedding_service.create_embeddings(file_path)
            return {
                "result": result,
                "file_id": new_file.id,
                "status": status_value,
                "size": size,
                "file_name": filename,
                "message": "File uploaded and embeddings created",
            }
        else:  # Optionally, you can return a message if you want
            raise HTTPException(status_code=400, detail=str(e))
            return {"result": "File already exists.", "file_path": file_path}\

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@router.delete("/delete-embeddings/{file_id}")
async def delete_embeddings(file_id: int, db: Session = Depends(get_db)):
    try:
        # Fetch file from DB
        file_record = db.query(FileModel).filter(FileModel.id == file_id).first()
        if not file_record:
            raise HTTPException(status_code=404, detail="File not found")

        file_path = file_record.filepath

        embedding_service = EmbeddingService()
        deletion_result = await embedding_service.delete_embeddings(file_path)
        if deletion_result.get("status") != "success":
            raise HTTPException(status_code=500, detail=f"Embedding deletion failed: {deletion_result.get('message')}")
        
        db.delete(file_record)
        db.commit()
        
        if os.path.exists(file_path):
            os.remove(file_path)
        else:
            raise HTTPException(status_code=404, detail="File does not exist on disk")
        
        return {"status": "success", "message": "File and embeddings deleted"}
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

@router.get("/team")
def get_users(db: Session = Depends(get_db)):
    users = db.query(User).all()
    return [
        {
            "id": u.id,
            "name": u.name,
            "email": u.email,
            "role": u.role,
            "department": u.department,
            "status": u.status,
            "invited_by": u.invited_by,
            "invited_at": str(u.invited_at) if u.invited_at else None
        }
        for u in users
    ]



@router.post("/team/invite")
async def invite_team_member(member: InviteTeamMember, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == member.email).first()
    if existing_user:
        raise HTTPException(status_code=409, detail="User already invited")

    new_user = User(
        name=member.name,
        email=member.email,
        role=member.role,
        department=member.department,
        status=member.status,
        invited_by=member.invitedBy,
        invited_at=date.today()
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": f"User added successfully {new_user.email}"}

@router.delete("/team/{user_id}")
async def delete_team_member(user_id: int = Path(..., title="User ID"), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    db.delete(user)
    db.commit()
    return {"message": f"User with ID {user_id} deleted successfully"}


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