# MedX AI 🏥

[![Next.js](https://img.shields.io/badge/Next.js-14.2.13-black?logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.9%2B-3776ab?logo=python)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-18-61dafb?logo=react)](https://react.dev/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

An intelligent medical prediction system leveraging machine learning to assess health risks for heart attack mortality and heat stroke. MedX AI combines a modern web interface with robust ML models to provide clinical insights and early warning systems.

## 🎯 Project Overview

MedX AI is a full-stack healthcare application designed to predict two critical medical conditions using advanced machine learning algorithms:

1. **Heart Attack Mortality Risk**: Predicts the likelihood of mortality in heart attack patients based on clinical indicators
2. **Heat Stroke Risk Assessment**: Evaluates heat stroke risk considering environmental and physiological factors

The system processes patient data through trained ML models and provides clinical recommendations in real-time, making it a valuable tool for healthcare professionals and medical institutions.

---

## ✨ Features

- **Dual Prediction Models**: Heart attack mortality and heat stroke risk assessment
- **Real-time Analysis**: Instant risk predictions with confidence scores
- **Clinical Recommendations**: Contextual guidance based on risk levels
- **Interactive 3D UI**: Modern, engaging interface with Three.js visualizations
- **RESTful API**: Well-documented endpoints for easy integration
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Production Ready**: CORS enabled and optimized for deployment

---

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 14.2.13 (React 18)
- **Styling**: Tailwind CSS 3.4.1
- **3D Graphics**: Three.js with React Three Fiber
- **Animations**: GSAP 3.12.5, Locomotive Scroll
- **Language**: JavaScript/JSX with TypeScript support

### Backend
- **Framework**: FastAPI 0.104.1
- **Server**: Uvicorn 0.24.0
- **ML Libraries**: 
  - scikit-learn 1.3.2 (ML algorithms)
  - XGBoost 2.0.3 (Gradient boosting)
  - NumPy 1.24.3 (Numerical computing)
  - Joblib 1.3.2 (Model serialization)
- **Data Validation**: Pydantic 2.4.2
- **Language**: Python 3.9+

### Infrastructure
- **Database**: Optional (currently stateless)
- **Containerization**: Docker-ready
- **Deployment**: Vercel (Frontend), Any Python host (Backend)

---

## 📊 Machine Learning Models

### 1. Heart Attack Mortality Prediction
**Model Type**: Gradient Boosting Classifier  
**File**: `backend/models/mortality_model.joblib`

**Input Features** (12 clinical parameters):
- Age
- Anaemia status
- Creatinine Phosphokinase (CPK) level
- Diabetes status
- Ejection fraction (%)
- High blood pressure status
- Platelets count
- Serum creatinine level
- Serum sodium level
- Sex
- Smoking status
- Follow-up period (days)

**Output**: Risk score (0-1) → Risk Level Classification → Clinical Recommendation

### 2. Heat Stroke Risk Prediction
**Model Type**: Machine Learning Classifier  
**File**: `backend/models/heat_stroke_predictor_model.pkl`

**Input Features** (11 environmental & physiological parameters):
- Age
- Alcohol use history
- Acclimatization level
- Clothing type
- Ambient temperature (°C)
- Humidity (%)
- Physical exertion level
- Body temperature (°C)
- Heart rate (bpm)
- Respiration rate (breaths/min)
- Sweat level

**Output**: Risk score (0-1) → Risk Level Classification → Clinical Warning & Recommendation

**Engineered Features**:
- Temperature-Humidity Index (THI)
- Heat Index calculation
- Feature interactions for better predictions

---

## 📚 Research & Development

This project is backed by comparative analysis and research into:
- Cardiovascular disease prediction methodologies
- Environmental heat stress assessment
- ML model evaluation and optimization
- Clinical data validation standards

For detailed research findings, see: [RESEARCH_PAPER_COMPARATIVE_ANALYSIS.tex](RESEARCH_PAPER_COMPARATIVE_ANALYSIS.tex)

---

## 🚀 Getting Started

### Prerequisites
- Python 3.9 or higher
- Node.js 16 or higher
- npm or yarn package manager
- Git

### Installation & Setup

#### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/medx-ai.git
cd medx-ai
```

#### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r ../requirements.txt
```

#### 3. Frontend Setup

```bash
# From project root
npm install
# or
yarn install
```

#### 4. Environment Configuration (Optional)
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## 🏃 Running the Application

### Option 1: Run Both Services (Recommended for Development)

**Terminal 1 - Backend**:
```bash
cd backend
# Activate virtual environment (if not already activated)
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate

python main.py
```

**Terminal 2 - Frontend**:
```bash
npm run dev
# or
yarn dev
```

### Option 2: Development Mode with Hot Reload

Backend will start on: `http://0.0.0.0:8000`  
Frontend will start on: `http://localhost:3000`

### Build for Production

```bash
# Frontend build
npm run build
npm start

# Backend (using gunicorn)
gunicorn -w 4 -b 0.0.0.0:8000 main:app
```

---

## 🌐 API Documentation

### Base URL
```
http://localhost:8000
```

### Interactive API Docs
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Endpoints

#### Heart Attack Risk Prediction
```http
POST /api/predict-heart-attack
Content-Type: application/json

{
  "age": 65,
  "anaemia": 0,
  "creatinine_phosphokinase": 500,
  "diabetes": 1,
  "ejection_fraction": 45,
  "high_blood_pressure": 1,
  "platelets": 200000,
  "serum_creatinine": 1.2,
  "serum_sodium": 135,
  "sex": 1,
  "smoking": 0,
  "time": 30
}
```

**Response**:
```json
{
  "risk_score": 0.72,
  "risk_level": "High Risk",
  "recommendation": "Immediate medical attention required. Contact healthcare provider urgently."
}
```

#### Heat Stroke Risk Prediction
```http
POST /api/predict-heat-stroke
Content-Type: application/json

{
  "age": 35,
  "alcohol_use": 0,
  "acclimatization_level": 1,
  "clothing_type": 2,
  "ambient_temperature": 38.5,
  "humidity": 75,
  "physical_exertion": 3,
  "body_temperature": 39.2,
  "heart_rate": 110,
  "respiration_rate": 22,
  "sweat_level": 3
}
```

**Response**:
```json
{
  "risk_score": 0.85,
  "risk_level": "High Risk",
  "recommendation": "Immediate cooling measures required",
  "warning": "Critical heat stress detected. Seek emergency medical help immediately."
}
```

#### Health Check
```http
GET /health
```

**Response**:
```json
{
  "status": "healthy"
}
```

---

## 🏗 Project Structure

```
medx-ai/
├── backend/                           # FastAPI backend
│   ├── main.py                        # Application entry point
│   ├── requirements.txt               # Python dependencies
│   ├── models/                        # Pre-trained ML models
│   │   ├── mortality_model.joblib     # Heart attack model
│   │   └── heat_stroke_predictor_model.pkl  # Heat stroke model
│   ├── routes/                        # API endpoints
│   │   ├── heart_attack.py            # Heart attack prediction logic
│   │   ├── heat_stroke.py             # Heat stroke prediction logic
│   │   └── __init__.py
│   └── utils/                         # Utility functions
│       ├── model_loader.py            # Model loading and caching
│       ├── schemas.py                 # Pydantic data models
│       └── __init__.py
│
├── src/                               # Next.js frontend
│   ├── components/                    # React components
│   │   ├── PredictionForm.jsx         # Form component
│   │   ├── ResultCard.jsx             # Results display
│   │   ├── three.jsx                  # 3D visualization
│   │   ├── navbar.tsx                 # Navigation bar
│   │   └── ...
│   ├── pages/                         # Next.js pages
│   │   ├── index.js                   # Home page
│   │   ├── heart-attack-prediction.js # Heart attack page
│   │   ├── heat-stroke-prediction.js  # Heat stroke page
│   │   ├── signuppage.js              # Authentication
│   │   ├── api/                       # API routes
│   │   └── ...
│   └── styles/                        # CSS stylesheets
│
├── public/                            # Static assets
├── next.config.mjs                    # Next.js configuration
├── tailwind.config.js                 # Tailwind CSS config
├── postcss.config.mjs                 # PostCSS config
├── jsconfig.json                      # JavaScript config
├── package.json                       # Node.js dependencies
├── requirements.txt                   # Python dependencies
├── .gitignore                         # Git ignore rules
├── README.md                          # This file
├── LICENSE                            # MIT License
└── SETUP_GUIDE.md                     # Detailed setup guide
```

---

## 🔍 Key Components

### Frontend Pages
- **Home** (`/`): Landing page with project overview
- **Heart Attack Prediction** (`/heart-attack-prediction`): Input form and risk assessment
- **Heat Stroke Prediction** (`/heat-stroke-prediction`): Environmental data input and warnings
- **Demo** (`/demo`): Interactive 3D demonstrations
- **Signup** (`/signuppage`): User authentication

### Backend Modules

**model_loader.py**: Efficient model loading with caching
- Loads pre-trained models from disk
- Handles both joblib and pickle formats
- Caches models for performance optimization

**schemas.py**: Data validation
- Pydantic models for type checking
- Input/output schemas with field descriptions
- Automatic API documentation generation

---

## 🧪 Testing

### Manual API Testing
Use Postman, cURL, or the built-in Swagger UI:
```bash
# Start backend
python backend/main.py

# Visit: http://localhost:8000/docs
```

### Running Tests
```bash
# Add pytest configuration and tests in the future
pytest backend/tests/ -v
```

---

## 🚀 Deployment

### Frontend (Vercel)
```bash
# Connect your GitHub repo to Vercel
# Automatic deployments on push to main
vercel deploy
```

### Backend (Docker)
```dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY backend/requirements.txt .
RUN pip install -r requirements.txt

COPY backend/ .

CMD ["python", "main.py"]
```

**Deploy with Docker**:
```bash
docker build -t medx-ai:latest .
docker run -p 8000:8000 medx-ai:latest
```

### Backend (Cloud Platforms)
- **Heroku**: Add Procfile and deploy via Git
- **AWS/GCP/Azure**: Container deployment or serverless functions
- **Railway/Render**: Direct Git integration

---

## 📈 Performance & Optimization

- **Model Caching**: Pre-trained models cached in memory
- **Feature Engineering**: Optimized feature calculations
- **CORS Configuration**: Ready for cross-origin requests
- **Request Validation**: Pydantic automatic validation
- **Async Processing**: FastAPI async endpoints

---

## 🔒 Security Considerations

- [ ] Implement authentication for production
- [ ] Use HTTPS for all communications
- [ ] Validate all user inputs (already done with Pydantic)
- [ ] Secure API keys in environment variables
- [ ] Implement rate limiting
- [ ] Add request logging for audit trails
- [ ] Consider GDPR compliance for patient data

---

## 🐛 Troubleshooting

### Backend Issues

**Issue**: `Module not found` when starting backend
```bash
# Solution: Ensure virtual environment is activated and requirements installed
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
```

**Issue**: Port 8000 already in use
```bash
# Solution: Change port in main.py or kill existing process
python -m uvicorn main:app --port 8001
```

### Frontend Issues

**Issue**: API calls return CORS errors
```bash
# Solution: Ensure backend is running and NEXT_PUBLIC_API_URL is correct
# Check .env.local file configuration
```

**Issue**: Modules not found
```bash
# Solution: Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📝 Future Enhancements

- [ ] Add more prediction models (diabetes, stroke, etc.)
- [ ] Implement user authentication and data persistence
- [ ] Add patient data history tracking
- [ ] Create admin dashboard for model metrics
- [ ] Implement real-time monitoring and alerts
- [ ] Add mobile app with React Native
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Advanced analytics and reporting
- [ ] Model retraining pipeline
- [ ] Multi-language support
- [ ] Offline capability (PWA)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 🙋 Support & Contact

For questions, issues, or suggestions:
- Open an GitHub issue
- Contact: [your-email@example.com]
- Documentation: See [SETUP_GUIDE.md](SETUP_GUIDE.md)

---

## 🎓 Acknowledgments

- Built with ❤️ for healthcare innovation
- Powered by scikit-learn and XGBoost
- UI inspired by modern medical applications
- Research backed by medical literature

---

## 📊 Project Stats

- **Lines of Code**: 2000+
- **API Endpoints**: 3 (+ 2 prediction endpoints)
- **ML Models**: 2 trained classifiers
- **Supported Predictions**: Heart Attack & Heat Stroke
- **Frontend Components**: 8+
- **Tech Stack Depth**: Full-Stack

---

**Made with ❤️ by [Your Name/Organization]**

*Last Updated: May 2026*
