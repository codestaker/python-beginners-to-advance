# 4. Introduction to Object-Oriented Programming (OOP)

Object-Oriented Programming (OOP) is a programming paradigm based on the concept of "objects", which can contain data in the form of fields (often known as attributes or properties) and code in the form of procedures (often known as methods).

OOP is a powerful way to structure your programs, making them more modular, reusable, and easier to understand.

## Classes and Objects

The two main concepts in OOP are classes and objects.

-   **Class:** A class is a blueprint for creating objects. It defines a set of attributes and methods that the created objects will have.
-   **Object:** An object is an instance of a class. It's a concrete entity created from the class blueprint.

Think of a `Car` class. The class would define the properties that all cars have (like `color` and `brand`) and the things they can do (like `drive()` and `stop()`). An individual car, like a "red Ferrari," would be an object of the `Car` class.

## Defining a Class

You can define a class using the `class` keyword.

```python
class Dog:
    # This is a special method called the constructor.
    # It's called when an object is created.
    def __init__(self, name, age):
        self.name = name
        self.age = age

    # This is a method
    def bark(self):
        print("Woof!")

    def get_info(self):
        print(f"Name: {self.name}, Age: {self.age}")
```

-   **`__init__()`:** This is the constructor method. It's used to initialize the attributes of an object when it's created. The `self` parameter is a reference to the current instance of the class and is used to access variables that belong to the class.
-   **Attributes:** `name` and `age` are attributes of the `Dog` class.
-   **Methods:** `bark()` and `get_info()` are methods, which are functions that belong to the class.

## Creating Objects

Once you have a class, you can create objects (instances) from it.

```python
# Create two Dog objects
dog1 = Dog("Buddy", 3)
dog2 = Dog("Lucy", 5)

# Access the attributes of the objects
print(dog1.name)  # Output: Buddy
print(dog2.age)   # Output: 5

# Call the methods of the objects
dog1.bark()       # Output: Woof!
dog2.get_info()   # Output: Name: Lucy, Age: 5
```

This is just a brief introduction to OOP. There are many more concepts to learn, such as inheritance, polymorphism, and encapsulation, which you will explore in the advanced section.

By understanding classes and objects, you can start to write more organized and scalable Python applications.
