from flask import Blueprint, jsonify, request
from werkzeug.utils import secure_filename
import os

from config import Config
from services.prediction_service import predict_image
from utils.file_utils import allowed_file

predict_bp = Blueprint('predict', __name__)


@predict_bp.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({
            "error": "No file provided",
            "message": "Please upload an MRI scan image"
        }), 400

    file = request.files['file']

    if file.filename == '':
        return jsonify({
            "error": "No file selected",
            "message": "Please select a file to upload"
        }), 400

    if not allowed_file(file.filename):
        return jsonify({
            "error": "Invalid file type",
            "message": "Allowed file types: PNG, JPG, JPEG, BMP, GIF"
        }), 400

    try:
        filename = secure_filename(file.filename)
        file_path = os.path.join(Config.UPLOAD_FOLDER, filename)
        file.save(file_path)

        result = predict_image(file_path)

        return jsonify(result), 200

    except Exception as e:
        return jsonify({
            "error": "Prediction failed",
            "message": str(e)
        }), 500

    finally:
        if os.path.exists(file_path):
            os.remove(file_path)
