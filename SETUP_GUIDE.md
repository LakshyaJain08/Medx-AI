# MedX AI - ML Models Integration Setup Guide

## 📁 Project Structure Created

```
Medx-AI/
├── backend/
│   ├── main.py                          # FastAPI application
│   ├── requirements.txt                 # Python dependencies
│   ├── models/
│   │   ├── mortality_model.joblib       # Heart attack model
│   │   └── heat_stroke_predictor_model.pkl  # Heat stroke model
│   ├── routes/
│   │   ├── heart_attack.py              # Heart attack prediction endpoint
│   │   ├── heat_stroke.py               # Heat stroke prediction endpoint
│   │   └── __init__.py
│   └── utils/
│       ├── model_loader.py              # Model loading utilities
│       ├── schemas.py                   # Pydantic schemas for validation
│       └── __init__.py
├── src/
│   ├── components/
│   │   ├── PredictionForm.jsx           # Reusable prediction form component
│   │   └── ResultCard.jsx               # Reusable result display component
│   ├── pages/
│   │   ├── heart-attack-prediction.js   # Heart attack prediction page
│   │   ├── heat-stroke-prediction.js    # Heat stroke prediction page
│   │   └── ...
│   └── ...
└── ...
```

## 🚀 Setup Instructions

### Step 1: Copy Model Files

**IMPORTANT:** You need to copy your model files to the backend/models folder:

1. Copy `mortality_model.joblib` to `backend/models/`
2. Copy `heat_stroke_predictor_model.pkl` to `backend/models/`

Command (Windows PowerShell):
```powershell
# From your Downloads or wherever the models are
Copy-Item "path/to/mortality_model.joblib" -Destination "c:\Users\laksh\Desktop\Medx-AI\backend\models\"
Copy-Item "path/to/heat_stroke_predictor_model.pkl" -Destination "c:\Users\laksh\Desktop\Medx-AI\backend\models\"
```

### Step 2: Install Python Backend Dependencies

```powershell
cd c:\Users\laksh\Desktop\Medx-AI\backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
# source venv/bin/activate

pip install -r requirements.txt
```

### Step 3: Start FastAPI Backend

```powershell
python main.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Step 4: In a New Terminal, Start Next.js Frontend

```powershell
cd c:\Users\laksh\Desktop\Medx-AI
npm run dev
```

You should see:
```
✓ Ready in 5.2s
- Local: http://localhost:3000
```

## 🌐 Access Points

- **Frontend**: http://localhost:3000
  - Heart Attack Prediction: http://localhost:3000/heart-attack-prediction
  - Heat Stroke Prediction: http://localhost:3000/heat-stroke-prediction

- **Backend API**: http://localhost:8000
  - API Docs: http://localhost:8000/docs
  - Heart Attack Endpoint: POST http://localhost:8000/api/predict-heart-attack
  - Heat Stroke Endpoint: POST http://localhost:8000/api/predict-heat-stroke

## 📊 API Endpoints

### Heart Attack Prediction
```bash
POST http://localhost:8000/api/predict-heart-attack

Body (JSON):
{
  "age": 65,
  "anaemia": 1,
  "creatinine_phosphokinase": 150,
  "diabetes": 0,
  "ejection_fraction": 38,
  "high_blood_pressure": 1,
  "platelets": 200000,
  "serum_creatinine": 1.5,
  "serum_sodium": 130,
  "sex": 0,
  "smoking": 0,
  "time": 130
}
```

### Heat Stroke Prediction
```bash
POST http://localhost:8000/api/predict-heat-stroke

Body (JSON):
{
  "age": 30,
  "alcohol_use": 0,
  "acclimatization_level": 1,
  "clothing_type": 2,
  "ambient_temperature": 42,
  "humidity": 80,
  "physical_exertion": 2,
  "body_temperature": 38.5,
  "heart_rate": 95,
  "respiration_rate": 20,
  "sweat_level": 2
}
```

## 🧪 Testing the Models

### Option 1: Use Swagger UI
1. Go to http://localhost:8000/docs
2. Find the prediction endpoints
3. Click "Try it out"
4. Enter sample data
5. Execute

### Option 2: Use Frontend UI
1. Go to http://localhost:3000
2. Click on "HEART RISK" or "HEAT RISK" in navbar
3. Fill in the clinical details
4. Click "Get Prediction"

## ⚙️ Troubleshooting

### Model Files Not Found
- Make sure model files are in `backend/models/` folder
- Check filename spelling exactly matches:
  - `mortality_model.joblib`
  - `heat_stroke_predictor_model.pkl`

### FastAPI won't start
```powershell
# Verify Python and packages are installed
python --version
pip list

# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### CORS Error (frontend can't reach backend)
- Backend CORS is already configured
- Make sure backend is running on http://localhost:8000

### Frontend can't reach backend
- Open browser console (F12) for error details
- Check that both servers are running
- Verify URLs in frontend pages match backend port (8000)

## 📝 Next Steps

1. Test both models with sample data
2. Verify predictions are accurate
3. Add any custom styling/branding
4. Consider adding patient history/records storage
5. Deploy to production (set CORS origins to your domain)

## ⚠️ Important Notes

- These models are for educational/research purposes only
- Always include medical disclaimers
- Never rely solely on AI predictions for medical decisions
- Implement proper logging and monitoring for production use
- Consider authentication for sensitive medical data

---

**All files have been created and ready to use!** 🎉
