from pydantic import BaseModel
from pydantic import BaseModel, EmailStr
from typing import Literal
from datetime import datetime
from typing_extensions import List, TypedDict
from langchain_core.documents import Document
class QueryRequest(BaseModel):
    query: str
    conversation_id: int

class State(TypedDict):
    question: str
    context: List[Document]
    history: List[dict]
    answer: str
    file_path: str

class UserCreate(BaseModel):
    name: str
    email: str
    role: str = None
    department: str = None

class UserLogin(BaseModel):
    email: str


class InviteTeamMember(BaseModel):
    email: EmailStr
    name: str
    role: Literal["admin", "user", "viewer"]
    status: Literal["active", "pending"] = "active"
    department: str
    invitedBy: EmailStr


class ConversationCreate(BaseModel):
    user_email: EmailStr
class ConversationOut(BaseModel):
    id: int
    user_email: EmailStr
    title: str
    created_at: datetime

    class Config:
        from_attributes = True


class MessageResponse(BaseModel):
    id: int
    conversation_id: int
    sender: str
    content: str
    created_at: datetime

    class Config:
        from_attributes = True


class Feedback(BaseModel):
    feedback_type: str
    priority: str
    subject: str
    description: str
    user_email: str