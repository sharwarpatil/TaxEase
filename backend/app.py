from flask import Flask
from flask_cors import CORS
from auth import auth_bp
from pan_verification import pan_bp
from itr_routes import itr_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(auth_bp, url_prefix="/auth")
app.register_blueprint(pan_bp, url_prefix="/pan")
app.register_blueprint(itr_bp, url_prefix="/itr")

if __name__ == "__main__":
    app.run(debug=True)
