# 2. Decorators

Decorators are a powerful and widely used feature in Python. A decorator is a function that takes another function as an argument, adds some kind of functionality, and then returns another function. This is all done without altering the source code of the original function you're decorating.

## A Simple Decorator

Let's start with a simple example to understand the concept.

```python
def my_decorator(func):
    def wrapper():
        print("Something is happening before the function is called.")
        func()
        print("Something is happening after the function is called.")
    return wrapper

def say_hello():
    print("Hello!")

# Decorating the function
say_hello = my_decorator(say_hello)

say_hello()
```

This is the basic idea of a decorator. We've "decorated" the `say_hello` function with `my_decorator`.

## Syntactic Sugar (`@`)

Python provides a much cleaner way to apply decorators using the `@` symbol. This is known as "syntactic sugar."

The following code is equivalent to the example above:

```python
def my_decorator(func):
    def wrapper():
        print("Something is happening before the function is called.")
        func()
        print("Something is happening after the function is called.")
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()
```

## Decorators with Arguments

What if the function we are decorating has arguments? We need to handle them in our decorator. We can use `*args` and `**kwargs` in the wrapper function to accept any number of positional and keyword arguments.

```python
def do_twice(func):
    def wrapper(*args, **kwargs):
        func(*args, **kwargs)
        func(*args, **kwargs)
    return wrapper

@do_twice
def greet(name):
    print(f"Hello, {name}")

greet("Alice")
```
Output:
```
Hello, Alice
Hello, Alice
```

## Practical Use Case: Timing a Function

A common use case for decorators is to measure the execution time of a function.

```python
import time

def timer_decorator(func):
    def wrapper(*args, **kwargs):
        start_time = time.time()
        result = func(*args, **kwargs)
        end_time = time.time()
        print(f"Function {func.__name__} took {end_time - start_time:.4f} seconds to run.")
        return result
    return wrapper

@timer_decorator
def long_running_function():
    time.sleep(2)
    print("Function finished.")

long_running_function()
```

Decorators are a key concept in Python, often used in web frameworks (like Flask and Django) and other libraries to add functionality like logging, authentication, and caching.
