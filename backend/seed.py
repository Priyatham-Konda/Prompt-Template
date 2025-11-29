import asyncio
from backend.database import SessionLocal, engine, Base
from backend.models import Prompt
from sqlalchemy.future import select

initial_prompts = [
    {
        "title": "Creative Writing",
        "content": "Write a story about a time traveler who accidentally changes a minor historical event.",
        "tags": ["creative", "story"],
        "author": "System"
    },
    {
        "title": "Code Debugging",
        "content": "Act as a senior python developer. Debug the following code and explain the fix:",
        "tags": ["coding", "python"],
        "author": "System"
    },
    {
        "title": "Email Generator",
        "content": "Write a professional email to a client explaining a delay in the project timeline due to unforeseen technical challenges.",
        "tags": ["business", "email"],
        "author": "System"
    },
    {
        "title": "Recipe Improver",
        "content": "I have these ingredients: chicken, rice, broccoli, and soy sauce. Suggest a creative recipe that isn't just a stir-fry.",
        "tags": ["cooking", "creative"],
        "author": "System"
    },
    {
        "title": "ELI5 Concept",
        "content": "Explain the concept of Quantum Entanglement to a 5-year-old using simple analogies.",
        "tags": ["learning", "science"],
        "author": "System"
    }
]

async def seed():
    print("Creating tables...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    print("Checking for existing data...")
    async with SessionLocal() as db:
        result = await db.execute(select(Prompt))
        existing_prompts = result.scalars().all()
        
        if not existing_prompts:
            print("Seeding database...")
            for prompt_data in initial_prompts:
                prompt = Prompt(**prompt_data)
                db.add(prompt)
            await db.commit()
            print("Database seeded successfully!")
        else:
            print("Database already contains data. Skipping seed.")

if __name__ == "__main__":
    asyncio.run(seed())
