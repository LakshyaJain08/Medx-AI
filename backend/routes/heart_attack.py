from fastapi import APIRouter, HTTPException
import numpy as np
from utils.model_loader import ModelLoader
from utils.schemas import HeartAttackInput, HeartAttackOutput

router = APIRouter()

@router.post("/predict-heart-attack", response_model=HeartAttackOutput)
async def predict_heart_attack(data: HeartAttackInput):
    """
    Predict mortality risk for heart attack patients
    
    Clinical Features:
    - age: Patient age in years
    - anaemia: Blood condition (0/1)
    - creatinine_phosphokinase: CPK enzyme level
    - diabetes: Diabetic status (0/1)
    - ejection_fraction: Heart pumping efficiency (%)
    - high_blood_pressure: Hypertension status (0/1)
    - platelets: Blood platelets count
    - serum_creatinine: Kidney function marker
    - serum_sodium: Electrolyte level
    - sex: Gender (0=Female, 1=Male)
    - smoking: Smoking status (0/1)
    - time: Follow-up period in days
    """
    try:
        model_data = ModelLoader.get_heart_attack_model()
        
        # Extract the actual model from the dictionary
        if isinstance(model_data, dict):
            model = model_data.get("model")
            threshold = model_data.get("threshold", 0.5)
        else:
            model = model_data
            threshold = 0.5
        
        # Prepare input in correct order - from mortality_model.joblib
        input_data = np.array([[
            data.age,
            data.anaemia,
            data.creatinine_phosphokinase,
            data.diabetes,
            data.ejection_fraction,
            data.high_blood_pressure,
            data.platelets,
            data.serum_creatinine,
            data.serum_sodium,
            data.sex,
            data.smoking,
            data.time
        ]])
        
        # Get prediction probability
        risk_probability = model.predict_proba(input_data)[0][1]
        
        # Determine risk level based on threshold
        if risk_probability >= 0.7:
            risk_level = "High Risk"
            recommendation = "Immediate medical attention required. Schedule urgent cardiology consultation."
        elif risk_probability >= 0.4:
            risk_level = "Moderate Risk"
            recommendation = "Schedule cardiology appointment soon. Continue monitoring vital signs."
        else:
            risk_level = "Low Risk"
            recommendation = "Maintain regular health check-ups. Continue healthy lifestyle practices."
        
        return HeartAttackOutput(
            risk_score=float(risk_probability),
            risk_level=risk_level,
            recommendation=recommendation
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@router.get("/heart-attack-info")
async def heart_attack_info():
    """Get information about heart attack prediction model"""
    return {
        "model_name": "Heart Failure Mortality Prediction",
        "description": "Predicts mortality risk in heart failure patients",
        "features": [
            "age", "anaemia", "creatinine_phosphokinase", "diabetes",
            "ejection_fraction", "high_blood_pressure", "platelets",
            "serum_creatinine", "serum_sodium", "sex", "smoking", "time"
        ],
        "risk_thresholds": {
            "low": "0 - 0.4",
            "moderate": "0.4 - 0.7",
            "high": "0.7 - 1.0"
        },
        "disclaimer": "This model is for educational purposes and should not replace professional medical diagnosis."
    }
