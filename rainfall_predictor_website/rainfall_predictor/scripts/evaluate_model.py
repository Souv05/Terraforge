import joblib
import pandas as pd
from data_preprocessing import load_data, preprocess_data

# Load trained model
model = joblib.load("../models/rainfall_rf.pkl")

# Load & preprocess data
_, india_df = load_data()
X, y = preprocess_data(india_df)

# Predict
y_pred = model.predict(X)

# Align YEAR with filtered y
results = pd.DataFrame({
    "YEAR": y.index,        # use y's index
    "Actual": y.values,     # actual rainfall values
    "Predicted": y_pred     # predicted rainfall values
})

# Show few predictions
print(results.head(10))
