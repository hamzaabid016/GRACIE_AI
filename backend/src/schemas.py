from pydantic import BaseModel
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