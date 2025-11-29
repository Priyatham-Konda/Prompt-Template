from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from . import models, schemas

async def get_prompts(db: AsyncSession):
    result = await db.execute(select(models.Prompt))
    return result.scalars().all()

async def create_prompt(db: AsyncSession, prompt: schemas.PromptCreate):
    db_prompt = models.Prompt(**prompt.dict())
    db.add(db_prompt)
    await db.commit()
    await db.refresh(db_prompt)
    return db_prompt
