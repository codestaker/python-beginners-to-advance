# 4. Control Flow

Control flow is the order in which the computer executes statements in a script. In Python, you can control this flow using conditional statements and loops.

## 1. Conditional Statements (`if`, `elif`, `else`)

Conditional statements allow you to execute a block of code only if a certain condition is true.

### The `if` Statement

The `if` statement is used to test a condition. If the condition is `True`, the code block inside the `if` statement is executed.

```python
age = 20

if age >= 18:
    print("You are an adult.")
```

### The `else` Statement

The `else` statement can be combined with an `if` statement. It allows you to execute a block of code if the condition in the `if` statement is `False`.

```python
age = 16

if age >= 18:
    print("You are an adult.")
else:
    print("You are a minor.")
```

### The `elif` Statement

The `elif` (short for "else if") statement allows you to check for multiple conditions.

```python
score = 85

if score >= 90:
    print("Grade: A")
elif score >= 80:
    print("Grade: B")
elif score >= 70:
    print("Grade: C")
else:
    print("Grade: F")
```

## 2. Loops

Loops are used to execute a block of code repeatedly.

### The `while` Loop

The `while` loop executes a block of code as long as a specified condition is `True`.

```python
count = 1

while count <= 5:
    print("Count:", count)
    count = count + 1
```

### The `for` Loop

The `for` loop is used to iterate over a sequence (like a list, tuple, or string).

```python
# Looping through a list of fruits
fruits = ["apple", "banana", "cherry"]

for fruit in fruits:
    print(fruit)

# Looping through a string
for letter in "Python":
    print(letter)
```

#### The `range()` Function

The `range()` function is often used with `for` loops to generate a sequence of numbers.

```python
# Prints numbers from 0 to 4
for i in range(5):
    print(i)

# Prints numbers from 2 to 5
for i in range(2, 6):
    print(i)
```

Control flow statements are essential for creating programs that can make decisions and perform repetitive tasks. With these, you can start writing more complex and interesting programs.
