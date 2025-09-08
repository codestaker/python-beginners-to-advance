# 3. Operators in Python

Operators are special symbols in Python that carry out arithmetic or logical computation. The value that the operator operates on is called the operand.

## 1. Arithmetic Operators

Arithmetic operators are used to perform mathematical operations like addition, subtraction, multiplication, etc.

| Operator | Description          | Example              |
| :------- | :------------------- | :------------------- |
| `+`      | Addition             | `10 + 5` gives `15`  |
| `-`      | Subtraction          | `10 - 5` gives `5`   |
| `*`      | Multiplication       | `10 * 5` gives `50`  |
| `/`      | Division             | `10 / 5` gives `2.0` |
| `//`     | Floor Division       | `10 // 3` gives `3`  |
| `%`      | Modulus (remainder)  | `10 % 3` gives `1`   |
| `**`     | Exponent (power)     | `2 ** 3` gives `8`   |

```python
a = 10
b = 3

print("a + b =", a + b)
print("a - b =", a - b)
print("a * b =", a * b)
print("a / b =", a / b)
print("a // b =", a // b)
print("a % b =", a % b)
print("a ** b =", a ** b)
```

## 2. Comparison Operators

Comparison operators are used to compare two values. They return a boolean value, either `True` or `False`.

| Operator | Description                  | Example              |
| :------- | :--------------------------- | :------------------- |
| `==`     | Equal to                     | `5 == 5` is `True`   |
| `!=`     | Not equal to                 | `5 != 3` is `True`   |
| `>`      | Greater than                 | `5 > 3` is `True`    |
| `<`      | Less than                    | `3 < 5` is `True`    |
| `>=`     | Greater than or equal to     | `5 >= 5` is `True`   |
| `<=`     | Less than or equal to        | `3 <= 5` is `True`   |

```python
x = 5
y = 10

print("x == y:", x == y)
print("x != y:", x != y)
print("x > y:", x > y)
print("x < y:", x < y)
print("x >= 5:", x >= 5)
print("y <= 10:", y <= 10)
```

## 3. Logical Operators

Logical operators are used to combine conditional statements.

| Operator | Description                                         | Example                      |
| :------- | :-------------------------------------------------- | :--------------------------- |
| `and`    | Returns `True` if both statements are true          | `(5 > 3) and (10 > 5)` is `True` |
| `or`     | Returns `True` if one of the statements is true     | `(5 > 10) or (10 > 5)` is `True` |
| `not`    | Reverses the result, returns `False` if the result is true | `not(5 > 10)` is `True`      |

```python
is_sunny = True
is_warm = False

# and: both must be true
print("Is it a good day for the beach?", is_sunny and is_warm)

# or: at least one must be true
print("Is it a good day to be outside?", is_sunny or is_warm)

# not: reverses the boolean value
print("Is it not sunny?", not is_sunny)
```

Operators are the building blocks for writing expressions and making decisions in your code. In the next lesson, we'll see how to use them with control flow statements.
