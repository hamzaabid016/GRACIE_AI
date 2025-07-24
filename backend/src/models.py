from sqlalchemy import Column, Integer, String, BigInteger, TIMESTAMP, Date
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.sql import func

Base = declarative_base()

class FileModel(Base):
    __tablename__ = 'files'
    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(255), nullable=False)
    size = Column(BigInteger, nullable=False)
    type = Column(String(100))
    status = Column(String(50))
    filepath = Column(String(512), nullable=False)
    last_updated = Column(TIMESTAMP, nullable=False, server_default=func.now(), onupdate=func.now())

class User(Base):
    __tablename__ = 'users'
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(255), nullable=False)
    email = Column(String(255), nullable=False, unique=True)
    role = Column(String(100))
    department = Column(String(100))
    status = Column(String(50), default='pending')
    invited_by = Column(String(255))
    invited_at = Column(Date)