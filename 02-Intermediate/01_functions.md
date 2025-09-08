# 1. Functions

As programs get larger and more complex, it's important to break them down into smaller, manageable pieces. Functions are a way to do this. A function is a reusable block of code that performs a specific task.

## Defining and Calling a Function

You can define a function using the `def` keyword, followed by the function name and a pair of parentheses. The code block within the function is indented.

```python
# Define a function
def greet():
    print("Hello from a function!")

# Call the function
greet()
```

## Parameters and Arguments

You can pass data into a function through parameters. A parameter is a variable listed inside the parentheses in the function definition. An argument is the value that is sent to the function when it is called.

```python
# A function with one parameter
def greet_user(name):
    print("Hello, " + name + "!")

# Call the function with an argument
greet_user("Alice")
greet_user("Bob")
```

### Multiple Parameters

A function can have multiple parameters, separated by commas.

```python
def add_numbers(x, y):
    sum = x + y
    print("The sum is:", sum)

add_numbers(5, 3)
add_numbers(10, 20)
```

## Return Values

A function can also return a value to the caller using the `return` statement. This is useful when you want the function to produce a result that you can use in other parts of your code.

```python
def multiply_numbers(x, y):
    return x * y

# Call the function and store the result in a variable
result = multiply_numbers(4, 5)
print("The result is:", result)

# You can also use the result directly
print("3 * 6 is:", multiply_numbers(3, 6))
```

If a function does not have a `return` statement, it automatically returns `None`.

## Variable Scope

The scope of a variable is the part of the program where the variable is accessible.

-   **Local Scope:** A variable created inside a function is only accessible within that function.
-   **Global Scope:** A variable created outside of any function is a global variable and can be accessed from anywhere in the code.

```python
global_var = "I am global"

def my_function():
    local_var = "I am local"
    print(local_var)
    print(global_var)

my_function()

# This would cause an error because local_var is not accessible here
# print(local_var)
```

Functions are a fundamental concept in Python that will help you write cleaner, more organized, and more reusable code.
