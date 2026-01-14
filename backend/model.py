import numpy as np
from sklearn.ensemble import RandomForestRegressor

# ------------------------------
# Train ML Model (simple example)
# ------------------------------
def train_model():
    # Features:
    # budget, runtime, genre_score, release_score, star_power
    X = np.array([
        [50, 120, 1, 1, 7],
        [200, 150, 1, 1, 9],
        [30, 100, 0, 0, 4],
        [80, 130, 1, 0, 6],
        [20, 90, 0, 0, 3],
        [120, 140, 1, 1, 8]
    ])

    # Target: success score
    y = np.array([70, 90, 35, 65, 30, 85])

    model = RandomForestRegressor(
        n_estimators=100,
        random_state=42
    )
    model.fit(X, y)

    return model


# Train once when file loads
model = train_model()

# ------------------------------
# Prediction function
# ------------------------------
def predict_movie_success(data):
    genre_score = 1 if data["genre"] in ["Action", "Sci-Fi"] else 0
    release_score = 1 if data["releaseMonth"] in ["June", "December"] else 0

    features = np.array([[
        data["budget"],
        data["runtime"],
        genre_score,
        release_score,
        data["starPower"]
    ]])

    score = model.predict(features)[0]

    if score > 65:
        label = "Hit"
    elif score > 45:
        label = "Moderate"
    else:
        label = "Flop"

    return {
        "score": round(float(score), 2),
        "prediction": label,
        "confidence": round(min(95, score + 10), 2)
    }
