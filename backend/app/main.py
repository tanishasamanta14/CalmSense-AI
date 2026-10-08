from fastapi import FastAPI

app = FastAPI(title="CalmSense AI")


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "project": "CalmSense AI",
    }
