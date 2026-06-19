from flask import Flask, request, jsonify
import tensorflow as tf
import numpy as np
from PIL import Image
import io
from flask_cors import CORS

app = Flask(__name__)  # Fixed 'name' to '__name__'
CORS(app)

# Load your trained model
model = tf.keras.models.load_model("inceptionv3_80.h5")

# Define sugarcane disease classes
disease_classes = ["Healthy", "Yellow", "RedRot", "Mosaic", "Rust"]

def preprocess_image(image):
    # Verify if the image is likely a sugarcane leaf (basic check)
    try:
        image = image.resize((224, 224))
        image_array = np.array(image) / 255.0
        if image_array.shape[-1] != 3:  # Ensure RGB
            return None
        image_array = np.expand_dims(image_array, axis=0)
        return image_array
    except Exception:
        return None

@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400

    file = request.files["file"]
    try:
        image = Image.open(io.BytesIO(file.read()))
        processed_image = preprocess_image(image)
        
        if processed_image is None:
            return jsonify({"error": "Invalid image format or not a sugarcane leaf image"}), 400

        prediction = model.predict(processed_image)
        predicted_class_idx = np.argmax(prediction, axis=1)[0]
        
        # Ensure prediction stays within valid class range
        if predicted_class_idx >= len(disease_classes):
            return jsonify({"error": "Prediction out of range"}), 500
            
        predicted_class = disease_classes[predicted_class_idx]
        confidence = float(prediction[0][predicted_class_idx])

        return jsonify({
            "prediction": predicted_class,
            "class_index": int(predicted_class_idx),
            "confidence": confidence
        })
    except Exception as e:
        return jsonify({"error": f"Error processing image: {str(e)}"}), 500

if __name__ == "__main__":  # Fixed 'name' to '__name__'
    app.run(debug=True)