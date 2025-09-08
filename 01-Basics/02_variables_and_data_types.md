# 2. Variables and Data Types

In programming, we need a way to store and manage data. Variables are used for this purpose. Think of a variable as a container that holds a value.

## What is a Variable?

A variable is a name that refers to a value. You can assign a value to a variable and then use the variable's name to refer to that value in your code.

In Python, you can create a variable by simply giving it a name and assigning a value to it using the equals sign (`=`).

```python
# Assigning a value to a variable
message = "Hello, Python!"
print(message)

age = 25
print(age)
```

### Variable Naming Rules

When naming your variables, there are a few rules and conventions to follow:

-   A variable name must start with a letter or an underscore (`_`).
-   It cannot start with a number.
-   It can only contain alpha-numeric characters and underscores (A-z, 0-9, and `_`).
-   Variable names are case-sensitive (`age`, `Age`, and `AGE` are three different variables).
-   It's a common convention to use `snake_case` for variable names (e.g., `my_variable_name`).

## Data Types

Data can come in different types. Python has several built-in data types, but we will focus on the most common ones for now.

### 1. Strings (`str`)

A string is a sequence of characters, used to store text. You can create a string by enclosing characters in single quotes (`'`) or double quotes (`"`).

```python
greeting = "Hello, World!"
name = 'Alice'

print(greeting)
print(name)
```

### 2. Integers (`int`)

An integer is a whole number, without a fractional part.

```python
x = 10
y = -5

print(x)
print(y)
```

### 3. Floats (`float`)

A float (or floating-point number) is a number with a decimal point.

```python
pi = 3.14
price = 19.99

print(pi)
print(price)
```

### 4. Booleans (`bool`)

A boolean represents one of two values: `True` or `False`. Booleans are often used in conditional statements to control the flow of a program.

```python
is_learning = True
is_finished = False

print(is_learning)
print(is_finished)
```

## Checking the Type of a Variable

You can check the data type of a variable using the built-in `type()` function.

```python
message = "Hello"
age = 30
height = 5.9
is_active = True

print(type(message))  # Output: <class 'str'>
print(type(age))      # Output: <class 'int'>
print(type(height))   # Output: <class 'float'>
print(type(is_active))# Output: <class 'bool'>
```

Understanding variables and data types is fundamental to programming in Python. In the next lesson, we will learn about operators and how to perform operations on this data.
