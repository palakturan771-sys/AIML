
import os
import certifi
from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")

try:
    client = MongoClient(
        MONGO_URI,
        tls=True,
        tlsCAFile=certifi.where(),
        serverSelectionTimeoutMS=10000
    )

    client.admin.command("ping")

    print("MongoDB Connected Successfully!")

    db = client["BreastCareAI"]
    print("Database:", db.name)

    client.close()

except Exception as e:
    print("MongoDB Connection Failed!")
    print("Error:", e)
