
import os
from pymongo import MongoClient
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Connect to MongoDB Atlas
client = MongoClient(os.getenv("MONGO_URI"))

# Select database
db = client["BreastCareAI"]

# Create users collection reference
users_collection = db["users"]

print("BreastCare AI database is ready!")
