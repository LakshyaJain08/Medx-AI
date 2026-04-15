from fastapi import APIRouter, HTTPException
import numpy as np
from utils.model_loader import ModelLoader
from utils.schemas import HeatStrokeInput, HeatStrokeOutput

router = APIRouter()

@router.post("/predict-heat-stroke", response_model=HeatStrokeOutput)
async def predict_heat_stroke(data: HeatStrokeInput):
    """
    Predict heat stroke risk based on environmental and physiological factors
    
    Clinical Features:
    - age: Patient age in years
    - alcohol_use: Alcohol consumption history
    - acclimatization_level: Heat acclimatization level
    - clothing_type: Type of clothing worn
    - ambient_temperature: Environmental temperature (°C)
    - humidity: Air humidity percentage
    - physical_exertion: Level of physical activity
    - body_temperature: Core body temperature (°C)
    - heart_rate: Heart rate (bpm)
    - respiration_rate: Breathing rate (breaths/min)
    - sweat_level: Sweating intensity
    """
    try:
        model_data = ModelLoader.get_heat_stroke_model()
        
        # Extract the actual model from the dictionary or use directly
        if isinstance(model_data, dict):
            model = model_data.get("model")
        else:
            model = model_data
        
        # Create engineered features as per training notebook
        temp_humidity = data.ambient_temperature * data.humidity
        heat_index = data.ambient_temperature + 0.1 * data.humidity
        
        # Prepare input in correct order - from heat_stroke_predictor_model.pkl
        input_data = np.array([[
            data.age,
            data.alcohol_use,
            data.acclimatization_level,
            data.clothing_type,
            data.ambient_temperature,
            data.humidity,
            data.physical_exertion,
            data.body_temperature,
            data.heart_rate,
            data.respiration_rate,
            data.sweat_level,
            temp_humidity,
            heat_index
        ]])
        
        # Get prediction probability
        risk_probability = model.predict_proba(input_data)[0][1]
        
        # Clinical interpretation
        if risk_probability >= 0.8:
            risk_level = "High Risk"
            recommendation = "Move to cooler environment immediately. Provide hydration and monitoring. Consider hospitalization in extreme cases."
            warning = "⚠️ CRITICAL: Patient is under severe heat stress. Urgent intervention required."
        elif risk_probability >= 0.5:
            risk_level = "Moderate Risk"
            recommendation = "Relocate to cooler environment. Hydrate adequately. Monitor vital signs continuously."
            warning = "Monitor for heat exhaustion symptoms: dizziness, nausea, headache."
        else:
            risk_level = "Low Risk"
            recommendation = "Continue normal activities. Stay hydrated. Avoid prolonged sun exposure."
            warning = ""
        
        return HeatStrokeOutput(
            risk_score=float(risk_probability),
            risk_level=risk_level,
            recommendation=recommendation,
            warning=warning
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@router.get("/heat-stroke-info")
async def heat_stroke_info():
    """Get information about heat stroke prediction model"""
    return {
        "model_name": "Heat Stroke Risk Prediction",
        "description": "Predicts heat stroke risk based on environmental and physiological parameters",
        "features": [
            "age", "alcohol_use", "acclimatization_level", "clothing_type",
            "ambient_temperature", "humidity", "physical_exertion",
            "body_temperature", "heart_rate", "respiration_rate", "sweat_level"
        ],
        "risk_thresholds": {
            "low": "0 - 0.5",
            "moderate": "0.5 - 0.8",
            "high": "0.8 - 1.0"
        },
        "disclaimer": "This model is for educational purposes only. Seek immediate medical attention if heat stroke symptoms appear."
    }
