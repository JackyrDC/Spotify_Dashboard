import sqlite3
import os
import pandas as pd

CSV_PATH = "dataset_clean.csv"
DB_PATH = "spotify.db"

df = pd.read_csv(CSV_PATH)

df["duration_s"]= (df["duration_ms"] / 1000).round(2)
df = df.drop(columns=["duration_ms", "Unnamed: 0"])

conn = sqlite3.connect(DB_PATH)
df.to_sql("spotify_tracks", conn, if_exists="replace", index=False)

conn.execute("CREATE INDEX idx_artist ON spotify_tracks (artists);")
conn.execute("CREATE INDEX idx_genre ON spotify_tracks (track_genre);")
conn.execute("CREATE INDEX idx_popularity ON spotify_tracks (popularity);")
conn.commit()
conn.close()