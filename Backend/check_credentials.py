
import os
from urllib.parse import quote_plus
from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()

username = input("Enter your existing DB username: ")
password = input("Enter your existing DB password: ")

# Encode credentials safely
username = quote_plus(username)
password = quote_plus(password)

# Use the hostname from your NEW cluster's Atlas connection string
host = input("Enter your new cluster hostname: ").strip()

uri = (
    f"mongodb+srv://{username}:{password}@{host}/"
    "?retryWrites=true&w=majority"
)

try:
    client = MongoClient(
        uri,
        tls=True,
        serverSelectionTimeoutMS=10000
    )

    client.admin.command("ping")
    print("SUCCESS: Username and password accepted!")

    client.close()

except Exception as error:
    print("CONNECTION FAILED:")
    print(error)
