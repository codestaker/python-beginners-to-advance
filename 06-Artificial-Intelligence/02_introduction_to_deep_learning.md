# 2. Introduction to Deep Learning

Deep learning is a subfield of machine learning that is based on artificial neural networks. It has been the driving force behind many of the recent advances in AI, achieving state-of-the-art results in areas like computer vision and natural language processing.

## What are Neural Networks?

Artificial Neural Networks (ANNs) are computing systems inspired by the biological neural networks that constitute animal brains. The basic building block of a neural network is an artificial neuron, or a node.

### The Artificial Neuron

A single neuron takes one or more inputs, applies a set of weights to them, adds a bias, and then passes the result through an activation function to produce an output.

-   **Inputs:** The data that is fed into the neuron.
-   **Weights:** Values that are multiplied by the inputs. The network learns by adjusting these weights.
-   **Bias:** An extra input that is always 1 and has its own weight. It allows the neuron to shift the activation function.
-   **Activation Function:** A function that determines the output of the neuron. Common activation functions include Sigmoid, ReLU (Rectified Linear Unit), and Tanh.

## Structure of a Neural Network

A neural network consists of multiple layers of neurons:

1.  **Input Layer:** The first layer of the network, which receives the initial data. The number of neurons in this layer is equal to the number of features in the input data.
2.  **Hidden Layers:** The layers between the input and output layers. A neural network can have zero or more hidden layers. A "deep" neural network is one that has multiple hidden layers.
3.  **Output Layer:** The final layer of the network, which produces the output. The number of neurons in this layer depends on the task (e.g., one neuron for a regression problem, or multiple neurons for a classification problem).

## How Neural Networks Learn

Neural networks learn through a process called **training**. During training, the network is fed a large amount of data, and it adjusts its weights and biases to minimize the difference between its predictions and the actual labels. This process is typically done using an optimization algorithm called **gradient descent** and an algorithm called **backpropagation**.

1.  **Forward Propagation:** The input data is fed through the network, and the network produces an output (a prediction).
2.  **Loss Function:** A loss function (or cost function) is used to measure how far off the prediction is from the actual value.
3.  **Backpropagation:** The error is propagated backward through the network, and the weights and biases are adjusted to reduce the error.

This process is repeated many times (for many "epochs") until the network's performance is satisfactory.

In the next lessons, we will see how to implement and train neural networks using popular deep learning frameworks like TensorFlow and PyTorch.
