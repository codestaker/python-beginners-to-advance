# 3. Generators

Generators are a special type of iterator in Python. They allow you to iterate over a sequence of values, but unlike lists, they don't store all the values in memory at once. Instead, they generate the values on the fly, which makes them very memory-efficient, especially for large datasets.

## Creating a Generator

You can create a generator in two main ways: using a generator function or a generator expression.

### 1. Generator Functions

A generator function is defined like a normal function, but it uses the `yield` keyword instead of `return`. When a generator function is called, it returns a generator object, but it doesn't start execution immediately. The code in the function is only executed when you iterate over the generator object.

```python
# A generator function that yields numbers from 0 to n-1
def my_generator(n):
    print("Generator started")
    for i in range(n):
        print(f"Yielding {i}")
        yield i
    print("Generator finished")

# Create a generator object
gen = my_generator(3)

# Iterate over the generator
print(next(gen))  # Output: Yielding 0, then 0
print(next(gen))  # Output: Yielding 1, then 1
print(next(gen))  # Output: Yielding 2, then 2
# print(next(gen)) # This would raise a StopIteration exception
```

Each time `next()` is called, the function executes until it hits a `yield` statement. The value is then sent to the caller, and the function's state is paused until the next call.

You can also use a `for` loop to iterate over a generator:

```python
for num in my_generator(3):
    print(f"Received {num}")
```

### 2. Generator Expressions

Generator expressions provide a more concise way to create generators. They are similar to list comprehensions, but they use parentheses `()` instead of square brackets `[]`.

```python
# A list comprehension (stores all values in memory)
my_list = [i * i for i in range(5)]
print(my_list)

# A generator expression (generates values on the fly)
my_gen = (i * i for i in range(5))
print(my_gen)  # Output: <generator object <genexpr> at ...>

# Iterate over the generator
for num in my_gen:
    print(num)
```

## Why Use Generators?

The main advantage of generators is their memory efficiency.

Consider generating a list of a million numbers:

-   **List:** `my_list = [i for i in range(1000000)]` would create a list with one million numbers in memory.
-   **Generator:** `my_gen = (i for i in range(1000000))` creates a generator object that takes up very little memory. It will only generate the numbers as you need them.

This makes generators ideal for working with large data streams, such as reading large files or processing infinite sequences.

Generators are a powerful feature in Python for writing clean and efficient code, especially when dealing with large amounts of data.
