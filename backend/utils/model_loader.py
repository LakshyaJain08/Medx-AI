import joblib
import pickle
import os
from pathlib import Path

# Get the project root and models directory
MODELS_DIR = Path(__file__).parent.parent / "models"

class ModelLoader:
    _heart_attack_model = None
    _heat_stroke_model = None
    
    @classmethod
    def load_heart_attack_model(cls):
        """Load heart attack mortality prediction model"""
        if cls._heart_attack_model is None:
            try:
                model_path = MODELS_DIR / "mortality_model.joblib"
                loaded_data = joblib.load(str(model_path))
                
                # Model is saved as a dictionary with metadata
                if isinstance(loaded_data, dict):
                    cls._heart_attack_model = loaded_data
                    print(f"✓ Heart attack model loaded from {model_path}")
                    print(f"  - Model type: {loaded_data.get('model_name', 'Unknown')}")
                    print(f"  - AUC Score: {loaded_data.get('auc', 'N/A')}")
                else:
                    # If it's not a dict, assume it's the model directly
                    cls._heart_attack_model = {"model": loaded_data}
                    print(f"✓ Heart attack model loaded from {model_path}")
            except FileNotFoundError:
                print(f"❌ Heart attack model not found at {model_path}")
                raise
            except Exception as e:
                print(f"❌ Error loading heart attack model: {e}")
                raise
        return cls._heart_attack_model
    
    @classmethod
    def load_heat_stroke_model(cls):
        """Load heat stroke prediction model"""
        if cls._heat_stroke_model is None:
            try:
                model_path = MODELS_DIR / "heat_stroke_predictor_model.pkl"
                
                # Try loading with joblib first (more reliable)
                try:
                    loaded_data = joblib.load(str(model_path))
                    print(f"✓ Heat stroke model loaded with joblib from {model_path}")
                except Exception as e:
                    print(f"  Joblib loading failed, trying pickle...")
                    # Fall back to pickle
                    with open(str(model_path), 'rb') as f:
                        loaded_data = pickle.load(f)
                    print(f"✓ Heat stroke model loaded with pickle from {model_path}")
                
                # Model is saved as a CalibratedClassifierCV object
                if isinstance(loaded_data, dict):
                    cls._heat_stroke_model = loaded_data
                    print(f"  - Model type: {loaded_data.get('model_name', 'Unknown')}")
                else:
                    # Direct model object
                    cls._heat_stroke_model = {"model": loaded_data}
                    print(f"  - Model loaded successfully")
                    
            except FileNotFoundError:
                print(f"❌ Heat stroke model not found at {model_path}")
                raise
            except Exception as e:
                print(f"❌ Error loading heat stroke model: {e}")
                raise
        return cls._heat_stroke_model
    
    @classmethod
    def get_heart_attack_model(cls):
        """Get cached heart attack model"""
        return cls.load_heart_attack_model()
    
    @classmethod
    def get_heat_stroke_model(cls):
        """Get cached heat stroke model"""
        return cls.load_heat_stroke_model()
