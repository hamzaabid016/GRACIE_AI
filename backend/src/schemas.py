from pydantic import BaseModel
from pydantic import BaseModel, EmailStr
from typing import Literal
from typing_extensions import List, TypedDict
from langchain_core.documents import Document
class QueryRequest(BaseModel):
    query: str

class State(TypedDict):
    question: str
    context: List[Document]
    answer: str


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