# 2. NumPy

NumPy (Numerical Python) is the fundamental package for numerical computation in Python. It provides a powerful multi-dimensional array object, and tools for working with these arrays. NumPy is a cornerstone of the data science and machine learning ecosystem in Python.

## Getting Started

First, you need to install NumPy.

```bash
pip install numpy
```

By convention, NumPy is imported with the alias `np`.

```python
import numpy as np
```

## NumPy Arrays

The core of NumPy is the `ndarray` (n-dimensional array) object. It's a fast and flexible container for large datasets in Python.

### Creating Arrays

You can create a NumPy array from a Python list.

```python
# Create a 1D array
a = np.array([1, 2, 3, 4, 5])
print(a)

# Create a 2D array
b = np.array([[1, 2, 3], [4, 5, 6]])
print(b)
```

NumPy also provides several functions to create arrays:

```python
# Create an array of zeros
zeros = np.zeros((2, 3))  # 2 rows, 3 columns
print(zeros)

# Create an array of ones
ones = np.ones((3, 2))
print(ones)

# Create an array with a range of elements
c = np.arange(10)  # 0 to 9
print(c)
```

### Array Attributes

You can get information about an array through its attributes:

```python
print(b.shape)  # Output: (2, 3) -> 2 rows, 3 columns
print(b.ndim)   # Output: 2 -> number of dimensions
print(b.size)   # Output: 6 -> total number of elements
print(b.dtype)  # Output: int32 -> data type of the elements
```

## Array Operations

NumPy allows you to perform element-wise operations on arrays, which is very efficient.

### Arithmetic Operations

```python
x = np.array([1, 2, 3])
y = np.array([4, 5, 6])

# Element-wise addition
print(x + y)  # Output: [5 7 9]

# Element-wise subtraction
print(x - y)  # Output: [-3 -3 -3]

# Element-wise multiplication
print(x * y)  # Output: [ 4 10 18]

# Element-wise division
print(x / y)  # Output: [0.25 0.4  0.5 ]
```

### Universal Functions (ufunc)

NumPy provides many universal functions, which are functions that operate on `ndarray` objects in an element-by-element fashion.

```python
# Square root of each element
print(np.sqrt(x))

# Exponential of each element
print(np.exp(x))
```

## Indexing and Slicing

You can access and modify elements of a NumPy array using indexing and slicing, similar to Python lists.

```python
arr = np.arange(10)

# Get the element at index 3
print(arr[3])  # Output: 3

# Get a slice from index 2 to 5
print(arr[2:6])  # Output: [2 3 4 5]

# For 2D arrays
matrix = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])

# Get the element at row 1, column 2
print(matrix[1, 2])  # Output: 6

# Get the first two rows
print(matrix[:2, :])
```

NumPy is a vast library with many more features. This lesson provides a basic introduction, but it's a crucial tool for anyone doing data science or machine learning in Python.
