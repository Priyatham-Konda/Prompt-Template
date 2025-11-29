from pydantic import BaseModel
from typing import List, Optional

class PromptBase(BaseModel):
    title: str
    content: str
    tags: List[str] = []
    author: str = "Anonymous"

class PromptCreate(PromptBase):
    pass

class Prompt(PromptBase):
    id: int

    class Config:
        orm_mode = True
