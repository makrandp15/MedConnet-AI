import os
import sys
from database import engine, Base
import models

from sqlalchemy import text

def recreate_database():
    try:
        print("Dropping all tables with CASCADE...")
        with engine.begin() as conn:
            conn.execute(text("DROP SCHEMA public CASCADE;"))
            conn.execute(text("CREATE SCHEMA public;"))
        print("Creating all tables...")
        Base.metadata.create_all(bind=engine)
        print("Database schema successfully recreated.")
    except Exception as e:
        print(f"Error recreating database: {e}")

if __name__ == "__main__":
    recreate_database()
