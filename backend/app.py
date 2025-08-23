from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="EngNova IELTS API", version="1.0.0")

#Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:3000"],
    allow_credentials = True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# IELTS Vocabulary Data
vocabulary_data = [
    {
        "id": 1,
        "word": "Abundant",
        "definition": "Existing in large quantities; plentiful",
        "example": "The region has abundant natural resources.",
        "level": "Intermediate",
        "skill": "reading"
    },
    {
        "id": 2,
        "word": "Deteriorate",
        "definition": "Become progressively worse",
        "example": "Air quality tends to deteriorate in winter.",
        "level": "Advanced",
        "skill": "reading"
    },
    {
        "id": 3,
        "word": "Articulate",
        "definition": "Express thoughts clearly and effectively",
        "example": "She was very articulate during the interview.",
        "level": "Advanced",
        "skill": "speaking"
    }
]

@app.get("/")
async def root():
    return {"message": "Welcome to EngNova IELTS API!!"}

@app.get("/api/vocabulary")
async def get_vocabulary():
    return {"vocabulary": vocabulary_data}

@app.get("/api/vocabulary/{skill}")
async def get_vocabulary_by_skill(skill:str):
    filtered = [v for v in vocabulary_data if v["skill"].lower() == skill.lower()] 
    return {"vocabulary": filtered, "skill":skill}

@app.post("/api/score")
async def calculate_score(answer: dict):
    user_answer = answer.get("answer","")
    correct_answer = answer.get("correct","")

    score =0
    if user_answer.lower().strip() == correct_answer.lower().strip():
        score = 100
    elif user_answer.lower().strip() in correct_answer.lower().strip():
        score =50
    
    return {"score":score, "feedback": f"Your answer: '{user_answer}' " }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host ="0.0.0.0", port=8000)