from flask import Blueprint, request, jsonify
import jwt, datetime

auth_bp = Blueprint("auth", __name__)

SECRET_KEY = "your-secret-key"

# Dummy DB
users = {}

@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.json
    email = data["email"]
    password = data["password"]

    if email in users:
        return jsonify({"error": "User already exists"}), 400
    
    users[email] = {"password": password}
    return jsonify({"message": "Signup successful"}), 201

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json
    email = data["email"]
    password = data["password"]

    if email not in users or users[email]["password"] != password:
        return jsonify({"error": "Invalid credentials"}), 401
    
    token = jwt.encode(
        {"email": email, "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=1)},
        SECRET_KEY,
        algorithm="HS256"
    )
    return jsonify({"token": token})

@auth_bp.route("/google", methods=["POST"])
def google_auth():
    # Here you verify Google token from frontend using Google API
    token = request.json.get("token")
    return jsonify({"message": "Google Auth success", "token": token})
