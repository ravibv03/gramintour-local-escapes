
from fastapi import FastAPI
from database import test_connection

app = FastAPI(
    title="NammaVibe API",
    description="Backend for NammaVibe tourism marketplace"
)

@app.get("/")
def home():
    return {"message": "Welcome to NammaVibe API"}

@app.get("/database-test")
def database_test():
    try:
        test_connection()
        return {"status": "Database connected successfully"}
    except Exception as e:
        print("DATABASE ERROR:", repr(e), flush=True)
        return {"status": "Database connection failed"}
