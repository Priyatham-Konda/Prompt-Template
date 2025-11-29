from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from . import crud, models, schemas
from .database import engine, get_db, Base

app = FastAPI()

origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

@app.get("/")
def read_root():
    return {"message": "Prompt Template API is running"}

@app.get("/prompts", response_model=List[schemas.Prompt])
async def get_prompts(db: AsyncSession = Depends(get_db)):
    prompts = await crud.get_prompts(db)
    return prompts

@app.post("/prompts", response_model=schemas.Prompt)
async def create_prompt(prompt: schemas.PromptCreate, db: AsyncSession = Depends(get_db)):
    return await crud.create_prompt(db=db, prompt=prompt)
