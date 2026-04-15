from pydantic import BaseModel, Field
from typing import Optional

# Heart Attack Model Inputs
class HeartAttackInput(BaseModel):
    age: float = Field(..., description="Age in years")
    anaemia: int = Field(..., description="0=No, 1=Yes")
    creatinine_phosphokinase: float = Field(..., description="CPK level (mcg/L)")
    diabetes: int = Field(..., description="0=No, 1=Yes")
    ejection_fraction: float = Field(..., description="Ejection fraction (%)")
    high_blood_pressure: int = Field(..., description="0=No, 1=Yes")
    platelets: float = Field(..., description="Platelets (kiloplatelets/mL)")
    serum_creatinine: float = Field(..., description="Serum creatinine (mg/dL)")
    serum_sodium: float = Field(..., description="Serum sodium (mEq/L)")
    sex: int = Field(..., description="0=Female, 1=Male")
    smoking: int = Field(..., description="0=No, 1=Yes")
    time: float = Field(..., description="Follow-up period (days)")

class HeartAttackOutput(BaseModel):
    risk_score: float = Field(..., description="Mortality risk probability (0-1)")
    risk_level: str = Field(..., description="Low/Moderate/High Risk")
    recommendation: str = Field(..., description="Clinical recommendation")

# Heat Stroke Model Inputs
class HeatStrokeInput(BaseModel):
    age: int = Field(..., description="Age in years")
    alcohol_use: int = Field(..., description="0=No, 1=Yes")
    acclimatization_level: int = Field(..., description="0=Low, 1=Medium, 2=High")
    clothing_type: int = Field(..., description="1=Light, 2=Medium, 3=Heavy")
    ambient_temperature: float = Field(..., description="Temperature in Celsius")
    humidity: float = Field(..., description="Humidity percentage (0-100)")
    physical_exertion: int = Field(..., description="Activity level (1=Low, 2=Medium, 3=High)")
    body_temperature: float = Field(..., description="Body temperature in Celsius")
    heart_rate: int = Field(..., description="Heart rate (bpm)")
    respiration_rate: int = Field(..., description="Respiration rate (breaths/min)")
    sweat_level: int = Field(..., description="Sweat level (1=Low, 2=Medium, 3=High)")

class HeatStrokeOutput(BaseModel):
    risk_score: float = Field(..., description="Heat stroke risk probability (0-1)")
    risk_level: str = Field(..., description="Low/Moderate/High Risk")
    recommendation: str = Field(..., description="Clinical recommendation")
    warning: str = Field(..., description="Clinical warning if applicable")
