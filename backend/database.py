import sqlite3

DB_NAME = "ott.db"


# -----------------------------------
# Create database and table
# -----------------------------------
def init_db():
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS movies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            genre TEXT,
            release_month TEXT,
            success_score INTEGER,
            views INTEGER,
            revenue INTEGER
        )
    """)

    conn.commit()
    conn.close()


# -----------------------------------
# Insert sample data (only once)
# -----------------------------------
def seed_data():
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM movies")
    count = cursor.fetchone()[0]

    if count == 0:
        movies = [
            ("Galactic Warriors 2", "Sci-Fi", "December", 92, 145, 890),
            ("Mumbai Nights", "Drama", "July", 88, 132, 650),
            ("The Last Laugh", "Comedy", "November", 85, 118, 420),
            ("Shadow Protocol", "Action", "June", 82, 156, 780),
            ("Eternal Love", "Romance", "February", 78, 98, 340),
            ("Haunted Hour", "Horror", "October", 80, 105, 290)
        ]

        cursor.executemany("""
            INSERT INTO movies 
            (title, genre, release_month, success_score, views, revenue)
            VALUES (?, ?, ?, ?, ?, ?)
        """, movies)

    conn.commit()
    conn.close()


# -----------------------------------
# Analytics Queries
# -----------------------------------
def get_analytics():
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()

    # Genre performance
    cursor.execute("""
        SELECT genre, AVG(success_score)
        FROM movies
        GROUP BY genre
    """)
    genre_performance = [
        {"genre": row[0], "avgSuccess": round(row[1], 2)}
        for row in cursor.fetchall()
    ]

    # Monthly trends
    cursor.execute("""
        SELECT release_month, AVG(success_score)
        FROM movies
        GROUP BY release_month
    """)
    monthly_trends = [
        {"month": row[0], "success": round(row[1], 2)}
        for row in cursor.fetchall()
    ]

    # Top performing content
    cursor.execute("""
        SELECT title, genre, success_score, views, revenue
        FROM movies
        ORDER BY success_score DESC
        LIMIT 5
    """)
    top_content = [
        {
            "title": row[0],
            "genre": row[1],
            "score": row[2],
            "views": row[3],
            "revenue": row[4]
        }
        for row in cursor.fetchall()
    ]

    conn.close()

    return {
        "genrePerformance": genre_performance,
        "monthlyTrends": monthly_trends,
        "topContent": top_content
    }
