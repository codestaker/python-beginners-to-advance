# 3. TensorFlow and Keras

TensorFlow is a free and open-source software library for machine learning and artificial intelligence. It was developed by Google and is one of the most popular deep learning frameworks.

Keras is a high-level neural networks API, written in Python and capable of running on top of TensorFlow. It was developed with a focus on enabling fast experimentation.

## Getting Started

First, you need to install TensorFlow.

```bash
pip install tensorflow
```

## Building a Simple Neural Network with Keras

Let's build a simple neural network to classify images of handwritten digits from the MNIST dataset, which is a classic dataset in the machine learning community.

```python
import tensorflow as tf
from tensorflow import keras
import numpy as np

# Load the MNIST dataset
mnist = keras.datasets.mnist
(train_images, train_labels), (test_images, test_labels) = mnist.load_data()

# Normalize the images to be between 0 and 1
train_images = train_images / 255.0
test_images = test_images / 255.0

# Build the model
model = keras.Sequential([
    keras.layers.Flatten(input_shape=(28, 28)),  # Flattens the 28x28 image into a 1D array
    keras.layers.Dense(128, activation='relu'),   # A fully connected layer with 128 neurons
    keras.layers.Dense(10, activation='softmax')    # The output layer with 10 neurons (for 10 digits)
])

# Compile the model
model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy',
              metrics=['accuracy'])

# Train the model
model.fit(train_images, train_labels, epochs=5)

# Evaluate the model
test_loss, test_acc = model.evaluate(test_images,  test_labels, verbose=2)
print(f'\nTest accuracy: {test_acc}')

# Make predictions
predictions = model.predict(test_images)
print(f"Prediction for the first image: {np.argmax(predictions[0])}")
print(f"Actual label for the first image: {test_labels[0]}")
```

### Explanation of the Code

1.  **Load Data:** We load the MNIST dataset, which is included in Keras.
2.  **Preprocess Data:** We normalize the pixel values of the images to be between 0 and 1. This is a common preprocessing step.
3.  **Build the Model:**
    -   We use a `Sequential` model, which is a linear stack of layers.
    -   `Flatten`: This layer transforms the format of the images from a 2D-array (of 28 by 28 pixels), to a 1D-array of 28 * 28 = 784 pixels.
    -   `Dense`: These are fully connected neural layers. The first `Dense` layer has 128 nodes (or neurons). The second `Dense` layer is the output layer with 10 nodes, which returns an array of 10 probability scores that sum to 1. Each node contains a score that indicates the probability that the current image belongs to one of the 10 classes.
4.  **Compile the Model:** Before the model is ready for training, it needs a few more settings. These are added during the model's `compile` step:
    -   `optimizer`: This is how the model is updated based on the data it sees and its loss function.
    -   `loss`: This measures how accurate the model is during training.
    -   `metrics`: Used to monitor the training and testing steps.
5.  **Train the Model:** We train the model by calling the `fit` method.
6.  **Evaluate the Model:** We check how the model performs on the test dataset.
7.  **Make Predictions:** We can use the trained model to make predictions on new images.

TensorFlow and Keras make it relatively easy to get started with deep learning. This example is just the beginning, and there's a whole world of different network architectures and applications to explore.
