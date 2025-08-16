# predict.py
import joblib
import pandas as pd
import json

# Path to saved model
MODEL_PATH = "../models/rainfall_rf.pkl"

# Load trained model
model = joblib.load(MODEL_PATH)

# Function to predict rainfall from a dict or JSON
def predict_rainfall(input_data):
    """
    input_data: dict with keys 'JAN', 'FEB', ..., 'DEC'
    Returns predicted annual rainfall
    """
    # Convert input to DataFrame
    df = pd.DataFrame([input_data])
    
    # Predict
    prediction = model.predict(df)[0]
    return prediction

# Example usage
if __name__ == "__main__":
    # Sample input (replace with your own values)
    sample_input = {
        "JAN": 12.3,
        "FEB": 8.4,
        "MAR": 15.6,
        "APR": 22.0,
        "MAY": 35.5,
        "JUN": 120.2,
        "JUL": 250.1,
        "AUG": 300.3,
        "SEP": 180.4,
        "OCT": 95.2,
        "NOV": 40.5,
        "DEC": 20.1
    }

    prediction = predict_rainfall(sample_input)
    print(f"Predicted Annual Rainfall: {prediction:.2f} mm")
