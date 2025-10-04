from flask import Blueprint, request, jsonify

itr_bp = Blueprint("itr", __name__)

@itr_bp.route("/submit", methods=["POST"])
def submit_itr():
    data = request.json
    # Save to DB
    return jsonify({"message": "ITR submitted successfully", "data": data})
