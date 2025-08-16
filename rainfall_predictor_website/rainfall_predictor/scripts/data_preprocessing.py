import pandas as pd
import os

def load_data():
    base_path = r"C:\Users\SUBHRANIL\Desktop\rainfall_predictor\data"

    district_path = os.path.join(base_path, "district wise rainfall normal.csv")
    india_path = os.path.join(base_path, "rainfall in india 1901-2015.csv")

    district_df = pd.read_csv(district_path)
    india_df = pd.read_csv(india_path)

    print("District dataset shape:", district_df.shape)
    print("India rainfall dataset shape:", india_df.shape)

    return district_df, india_df

def preprocess_data(india_df):
    # Drop NA
    india_df = india_df.dropna()

    # Features = monthly + seasonal
    X = india_df[['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']]
    y = india_df['ANNUAL']  # Predicting Annual Rainfall

    return X, y

if __name__ == "__main__":
    _, india_df = load_data()
    X, y = preprocess_data(india_df)
    print("Features shape:", X.shape, "Target shape:", y.shape)
