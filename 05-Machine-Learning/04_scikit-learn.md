# 4. Scikit-learn

Scikit-learn is a free software machine learning library for the Python programming language. It features various classification, regression and clustering algorithms, and is designed to interoperate with the Python numerical and scientific libraries NumPy and SciPy.

## Getting Started

First, you need to install Scikit-learn.

```bash
pip install scikit-learn
```

## The Scikit-learn Workflow

Scikit-learn provides a consistent API for working with machine learning models. The general workflow is as follows:

1.  **Choose a model:** Import the model you want to use.
2.  **Instantiate the model:** Create an instance of the model, and you can specify hyperparameters here.
3.  **Arrange data:** Arrange your data into a features matrix (X) and a target vector (y).
4.  **Fit the model:** Train the model on your data by calling the `fit()` method.
5.  **Predict or transform:** Use the trained model to make predictions on new data with the `predict()` method.

## Supervised Learning Example: Linear Regression

Let's walk through a simple example of a supervised learning task: linear regression.

```python
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error

# 1. Sample Data
# Let's create some sample data where y is roughly 2*X + 1
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([3, 5, 7, 9, 11])

# 2. Split the data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 3. Choose and instantiate the model
model = LinearRegression()

# 4. Fit the model to the training data
model.fit(X_train, y_train)

# 5. Make predictions on the test data
y_pred = model.predict(X_test)

# 6. Evaluate the model
print(f"Predicted value: {y_pred[0]}")
print(f"Actual value: {y_test[0]}")
print(f"Mean Squared Error: {mean_squared_error(y_test, y_pred)}")
```

## Unsupervised Learning Example: K-Means Clustering

Here's a simple example of an unsupervised learning task: K-Means clustering.

```python
from sklearn.cluster import KMeans
import numpy as np

# Sample data
X = np.array([[1, 2], [1, 4], [1, 0],
              [10, 2], [10, 4], [10, 0]])

# Choose and instantiate the model
kmeans = KMeans(n_clusters=2, random_state=0)

# Fit the model
kmeans.fit(X)

# Get the cluster labels
print(kmeans.labels_)
# Output: [1 1 1 0 0 0]

# Predict the cluster for a new data point
print(kmeans.predict([[0, 0], [12, 3]]))
# Output: [1 0]
```

## What's Next?

Scikit-learn is a comprehensive library with a wide range of models and tools. This is just a brief introduction. To continue your learning, you can explore:

-   **Different Models:** Scikit-learn has models for many different tasks, such as Logistic Regression, Decision Trees, Support Vector Machines (SVMs), and more.
-   **Preprocessing:** Tools for scaling, normalizing, and encoding your data.
-   **Model Evaluation:** A wide range of metrics for evaluating your models' performance.
-   **Pipelines:** A tool for chaining together multiple steps in your machine learning workflow.

Scikit-learn is an essential tool for any data scientist or machine learning engineer working in Python.
