from __future__ import absolute_import
from __future__ import division
from __future__ import print_function

import numpy as np
import tensorflow.compat.v1 as tf

tf.disable_v2_behavior()

from config import Config


_graph = None
_labels = None


def load_graph(model_file):
    graph = tf.Graph()
    graph_def = tf.compat.v1.GraphDef()
    with open(model_file, "rb") as f:
        graph_def.ParseFromString(f.read())
    with graph.as_default():
        tf.import_graph_def(graph_def)
    return graph


def read_tensor_from_image_file(file_name, input_height=299, input_width=299,
                                input_mean=0, input_std=255):
    input_name = "file_reader"
    output_name = "normalized"
    file_reader = tf.io.read_file(file_name, input_name)
    if file_name.endswith(".png"):
        image_reader = tf.image.decode_png(file_reader, channels=3, name='png_reader')
    elif file_name.endswith(".gif"):
        image_reader = tf.squeeze(tf.image.decode_gif(file_reader, name='gif_reader'))
    elif file_name.endswith(".bmp"):
        image_reader = tf.image.decode_bmp(file_reader, name='bmp_reader')
    else:
        image_reader = tf.image.decode_jpeg(file_reader, channels=3, name='jpeg_reader')
    float_caster = tf.cast(image_reader, tf.float32)
    dims_expander = tf.expand_dims(float_caster, 0)
    resized = tf.image.resize(dims_expander, [input_height, input_width])
    normalized = tf.divide(tf.subtract(resized, [input_mean]), [input_std])
    sess = tf.Session()
    result = sess.run(normalized)
    return result


def load_labels(label_file):
    label = []
    proto_as_ascii_lines = tf.gfile.GFile(label_file).readlines()
    for l in proto_as_ascii_lines:
        label.append(l.rstrip())
    return label


def get_graph():
    global _graph
    if _graph is None:
        _graph = load_graph(Config.MODEL_PATH)
    return _graph


def get_labels():
    global _labels
    if _labels is None:
        _labels = load_labels(Config.LABEL_PATH)
    return _labels


def predict(image_path):
    graph = get_graph()
    labels = get_labels()

    t = read_tensor_from_image_file(
        image_path,
        input_height=Config.INPUT_HEIGHT,
        input_width=Config.INPUT_WIDTH,
        input_mean=Config.INPUT_MEAN,
        input_std=Config.INPUT_STD
    )

    input_name = "import/" + Config.INPUT_LAYER
    output_name = "import/" + Config.OUTPUT_LAYER
    input_operation = graph.get_operation_by_name(input_name)
    output_operation = graph.get_operation_by_name(output_name)

    with tf.Session(graph=graph) as sess:
        results = sess.run(
            output_operation.outputs[0],
            {input_operation.outputs[0]: t}
        )

    results = np.squeeze(results)
    top_k = results.argsort()[-5:][::-1]
    top_label = labels[top_k[0]]
    top_confidence = float(results[top_k[0]] * 100)

    return top_label, top_confidence
