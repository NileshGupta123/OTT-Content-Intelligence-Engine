import numpy as np
from sklearn.cluster import KMeans

# ---------------------------------
# Train K-Means clustering model
# ---------------------------------
def train_clustering_model():
    # Features:
    # [avg_watch_time, retention %, sessions_per_week]
    X = np.array([
        [4.5, 85, 12],   # Binge watcher
        [3.8, 80, 10],
        [1.5, 55, 4],    # Casual viewer
        [2.0, 60, 5],
        [3.0, 90, 8],    # Genre loyalist
        [2.8, 88, 7],
        [1.0, 40, 2],    # New releases only
        [0.8, 35, 1]
    ])

    model = KMeans(
        n_clusters=4,
        random_state=42,
        n_init=10
    )
    model.fit(X)

    return model


# Train model once
cluster_model = train_clustering_model()

# ---------------------------------
# Predict audience segments
# ---------------------------------
def get_audience_segments():
    labels = cluster_model.labels_

    segment_map = {
        0: "Binge Watchers",
        1: "Casual Viewers",
        2: "Genre Loyalists",
        3: "New Releases Only"
    }

    segment_counts = {}

    for label in labels:
        name = segment_map[label]
        segment_counts[name] = segment_counts.get(name, 0) + 1

    result = []
    for segment, count in segment_counts.items():
        result.append({
            "segment": segment,
            "count": count
        })

    return result
