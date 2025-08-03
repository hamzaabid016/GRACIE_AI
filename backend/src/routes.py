import os
from datetime import date

from fastapi import APIRouter, HTTPException, UploadFile, File, Depends, status, Path, Form, BackgroundTasks
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from typing import List

from .schemas import QueryRequest, UserCreate, UserLogin, InviteTeamMember, ConversationCreate, MessageResponse, Feedback
from .services.rag_service import  RAGService
from .services.embedding_service import EmbeddingService
from .models import FileModel, User, Conversation, Message
from .database.db import get_db
from .utilis import send_support_email, send_invite_email

router = APIRouter()


@router.post("/ask")
async def ask(request: QueryRequest, db: Session = Depends(get_db)) -> JSONResponse:
    try:
        query = request.query
        conversation_id = request.conversation_id
        if not query:
            raise ValueError("Missing 'query' in request body.")
        if not conversation_id:
            raise ValueError("Missing 'conversation_id' in request body.")
        
        # Retrieve conversation history
        past_messages = (
            db.query(Message)
            .filter(Message.conversation_id == conversation_id)
            .order_by(Message.created_at.asc())
            .all()
        )
        history = [{"sender": msg.sender, "content": msg.content} for msg in past_messages]

        # Save incoming (user) message
        user_msg = Message(
            conversation_id=conversation_id,
            sender="user",
            content=query
        )
        db.add(user_msg)
        db.commit()


        state = {
            "question": query,
            "history": history,
        }
        rag_service = RAGService()
        graph = rag_service.build_graph()
        result = graph.invoke(state)
        answer = result["answer"]

        assistant_msg = Message(
            conversation_id=conversation_id,
            sender="assistant",
            content=answer
        )
        db.add(assistant_msg)
        db.commit()

        conversation = db.query(Conversation).get(conversation_id)
        if conversation and conversation.title == "New Chat":
            title = rag_service.generate_title(query, answer)
            conversation.title = title
            db.commit()

        return {"result": answer}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/messages/{conversation_id}", response_model=List[MessageResponse])
def get_messages(conversation_id: int, db: Session = Depends(get_db)):
    messages = db.query(Message).filter(
        Message.conversation_id == conversation_id
    ).order_by(Message.created_at.asc()).all()

    if not messages:
        raise HTTPException(status_code=404, detail="No messages found for this conversation.")

    return messages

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
async def invite_team_member(member: InviteTeamMember, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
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

    background_tasks.add_task(
        send_invite_email,
        to_email=member.email,
        name=member.name,
        invited_by=member.invitedBy,
        role=member.role,
        department=member.department
    )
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

@router.post("/conversation")
def get_files(payload: ConversationCreate, db: Session = Depends(get_db)):

    new_convo = Conversation(
        user_email=payload.user_email,
        title="New Chat"
    )
    db.add(new_convo)
    db.commit()
    db.refresh(new_convo)
    return new_convo


@router.get("/conversations/{user_email}")
def get_user_conversations(user_email: str, db: Session = Depends(get_db)):
    conversations = db.query(Conversation).filter(Conversation.user_email == user_email).order_by(Conversation.created_at.desc()).all()
    return conversations


@router.post("/feedback")
async def receive_feedback(feedback: Feedback, background_tasks: BackgroundTasks):
    background_tasks.add_task(send_support_email, 
                              feedback_type=feedback.feedback_type,
                              priority=feedback.priority,
                              subject=feedback.subject,
                              description=feedback.description,
                              user_email=feedback.user_email,
                              to_email="support@endspace.com.au")
    return {"message": "Feedback received successfully"}
