from flask import Blueprint, request, jsonify

pan_bp = Blueprint("pan", __name__)

@pan_bp.route("/verify", methods=["POST"])
def verify_pan():
    pan = request.json.get("pan")
    # Dummy PAN validation logic (you would integrate an API like NSDL or ITD)
    if len(pan) == 10 and pan.isalnum():
        return jsonify({"status": "verified"})
    return jsonify({"status": "invalid"}), 400
