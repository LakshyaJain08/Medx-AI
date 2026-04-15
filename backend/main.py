from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import heart_attack, heat_stroke
import uvicorn

app = FastAPI(
    title="MedX AI - Medical Prediction API",
    description="API for heart attack and heat stroke predictions",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(heart_attack.router, prefix="/api", tags=["Heart Attack"])
app.include_router(heat_stroke.router, prefix="/api", tags=["Heat Stroke"])

@app.get("/")
async def root():
    return {
        "message": "MedX AI Backend is running",
        "version": "1.0.0",
        "endpoints": {
            "heart_attack": "/api/predict-heart-attack",
            "heat_stroke": "/api/predict-heat-stroke"
        }
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
