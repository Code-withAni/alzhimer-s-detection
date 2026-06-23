import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(BASE_DIR)


class Config:
    MODEL_PATH = os.path.join(ROOT_DIR, 'retrained_graph.pb')
    LABEL_PATH = os.path.join(ROOT_DIR, 'retrained_labels.txt')
    UPLOAD_FOLDER = os.path.join(BASE_DIR, 'uploads')
    ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'bmp', 'gif'}
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024

    INPUT_HEIGHT = 299
    INPUT_WIDTH = 299
    INPUT_MEAN = 128
    INPUT_STD = 128
    INPUT_LAYER = "Mul"
    OUTPUT_LAYER = "final_result"
