import os
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error, r2_score
import joblib
import matplotlib.pyplot as plt

# -------------------------------
# Paths
# -------------------------------
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # project root
DATA_PATH = os.path.join(ROOT, "data", "rainfall in india 1901-2015.csv")
MODEL_DIR = os.path.join(ROOT, "models")
PLOTS_DIR = os.path.join(ROOT, "plots")
MODEL_PATH = os.path.join(MODEL_DIR, "rainfall_rf.pkl")
FEATURE_PLOT_PATH = os.path.join(PLOTS_DIR, "feature_importance.png")

# Ensure folders exist
os.makedirs(MODEL_DIR, exist_ok=True)
os.makedirs(PLOTS_DIR, exist_ok=True)

# -------------------------------
# Load & preprocess data
# -------------------------------
df = pd.read_csv(DATA_PATH)

# -------------------------------
# Bypass NaNs in target
# -------------------------------
df = df.dropna(subset=["ANNUAL"])  # drop rows where target is NaN

# Use monthly columns as features
months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"]
X = df[months]
y = df["ANNUAL"]

# Fill missing feature values with median
X = X.fillna(X.median())

# Train/Test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# -------------------------------
# Train model
# -------------------------------
model = RandomForestRegressor(n_estimators=200, random_state=42)
model.fit(X_train, y_train)

# -------------------------------
# Evaluate
# -------------------------------
y_pred = model.predict(X_test)
mse = mean_squared_error(y_test, y_pred)
r2 = r2_score(y_test, y_pred)
print("========================================")
print(" Rainfall Prediction Model Evaluation")
print("========================================")
print(f"MSE : {mse:.2f}")
print(f"R²  : {r2:.2f}")

# -------------------------------
# Save model
# -------------------------------
joblib.dump(model, MODEL_PATH)
print(f"\n✅ Model saved at: {MODEL_PATH}")

# -------------------------------
# Plot Feature Importance
# -------------------------------
importances = model.feature_importances_
plt.figure(figsize=(10,6))
plt.bar(months, importances, color="skyblue")
plt.title("Feature Importance (Monthly Contribution)")
plt.ylabel("Importance")
plt.xlabel("Month")
plt.xticks(rotation=45)
plt.tight_layout()
plt.savefig(FEATURE_PLOT_PATH)
plt.show()
print(f"📊 Feature importance plot saved at: {FEATURE_PLOT_PATH}")
