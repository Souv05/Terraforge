# main.py
from fastapi import FastAPI
from pydantic import BaseModel, Field
from predict import predict_rainfall  # Import the prediction function

# -------------------------------
# FastAPI app
# -------------------------------
app = FastAPI(title="Rainfall Predictor API", version="1.0")

# -------------------------------
# Input schema
# -------------------------------
class RainfallInput(BaseModel):
    JAN: float | None = Field(None, description="Rainfall in January")
    FEB: float | None = Field(None, description="Rainfall in February")
    MAR: float | None = Field(None, description="Rainfall in March")
    APR: float | None = Field(None, description="Rainfall in April")
    MAY: float | None = Field(None, description="Rainfall in May")
    JUN: float | None = Field(None, description="Rainfall in June")
    JUL: float | None = Field(None, description="Rainfall in July")
    AUG: float | None = Field(None, description="Rainfall in August")
    SEP: float | None = Field(None, description="Rainfall in September")
    OCT: float | None = Field(None, description="Rainfall in October")
    NOV: float | None = Field(None, description="Rainfall in November")
    DEC: float | None = Field(None, description="Rainfall in December")

# -------------------------------
# Routes
# -------------------------------
@app.get("/")
def root():
    return {"message": "Welcome to Rainfall Predictor API"}

@app.post("/predict")
def predict(input_data: RainfallInput):
    """
    Predict annual rainfall from monthly rainfall input.
    """
    # Convert input to dict
    input_dict = input_data.dict()
    
    # Predict rainfall using the predict.py function
    predicted_rainfall = predict_rainfall(input_dict)
    
    return {"predicted_annual_rainfall_mm": round(predicted_rainfall, 2)}
