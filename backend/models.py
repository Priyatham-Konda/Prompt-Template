from sqlalchemy import Column, Integer, String, Text, ARRAY
from .database import Base

class Prompt(Base):
    __tablename__ = "prompts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    content = Column(Text)
    tags = Column(ARRAY(String), default=[])
    author = Column(String, default="Anonymous")
