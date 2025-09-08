# 2. Data Structures

Data structures are a way of organizing and storing data so that it can be accessed and used efficiently. Python has several built-in data structures, and we will cover the most common ones here.

## 1. Lists

A list is an ordered and mutable (changeable) collection of items. You can create a list by placing items inside square brackets `[]`, separated by commas.

```python
# Creating a list
fruits = ["apple", "banana", "cherry"]
numbers = [1, 2, 3, 4, 5]
mixed_list = [1, "hello", 3.14]

# Accessing items in a list (indexing starts at 0)
print(fruits[0])  # Output: apple
print(fruits[1])  # Output: banana

# Modifying a list
fruits[1] = "blueberry"
print(fruits)  # Output: ['apple', 'blueberry', 'cherry']

# Adding items to a list
fruits.append("orange")
print(fruits)

# Length of a list
print(len(fruits))
```

## 2. Tuples

A tuple is an ordered and immutable (unchangeable) collection of items. Tuples are created with round brackets `()`.

```python
# Creating a tuple
colors = ("red", "green", "blue")

# Accessing items in a tuple
print(colors[0])  # Output: red

# Tuples are immutable, so this would cause an error:
# colors[0] = "yellow"
```

Tuples are often used for data that should not be changed, such as coordinates or configuration settings.

## 3. Dictionaries

A dictionary is an unordered collection of key-value pairs. It's used to store data values like a map, which, unlike other data types that hold only a single value as an element, holds a key and a value. Dictionaries are created with curly braces `{}`.

```python
# Creating a dictionary
person = {
    "name": "Alice",
    "age": 30,
    "city": "New York"
}

# Accessing values by key
print(person["name"])  # Output: Alice
print(person["age"])   # Output: 30

# Modifying a value
person["age"] = 31
print(person)

# Adding a new key-value pair
person["email"] = "alice@example.com"
print(person)
```

## 4. Sets

A set is an unordered and unindexed collection of unique items. Sets are created with curly braces `{}` or the `set()` function.

```python
# Creating a set
numbers = {1, 2, 3, 4, 5, 5, 5}
print(numbers)  # Output: {1, 2, 3, 4, 5} (duplicates are removed)

# Adding items to a set
numbers.add(6)
print(numbers)

# Removing items from a set
numbers.remove(3)
print(numbers)
```

Sets are useful when you need to store a collection of items where the order doesn't matter and you don't want any duplicates.

Understanding these data structures is crucial for writing effective Python code. Each has its own strengths and is suited for different tasks.
