from inference.tf_inference import predict
from utils.descriptions import get_description


def predict_image(image_path):
    label, confidence = predict(image_path)
    display_label = label.title()
    description = get_description(display_label)

    return {
        "prediction": display_label,
        "confidence": round(confidence, 2),
        "description": description
    }
