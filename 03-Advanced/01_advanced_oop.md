# 1. Advanced Object-Oriented Programming (OOP)

In the intermediate section, you were introduced to the basics of classes and objects. Now, we will explore some of the more advanced concepts that make OOP such a powerful paradigm.

## 1. Inheritance

Inheritance allows us to define a class that inherits all the methods and properties from another class.

-   **Parent Class (or Base Class):** The class being inherited from.
-   **Child Class (or Derived Class):** The class that inherits from another class.

This is useful for code reusability.

```python
# Parent class
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        print("Some generic animal sound")

# Child class inheriting from Animal
class Dog(Animal):
    def speak(self):
        return "Woof!"

# Another child class
class Cat(Animal):
    def speak(self):
        return "Meow!"

my_dog = Dog("Buddy")
my_cat = Cat("Whiskers")

print(my_dog.name)
print(my_dog.speak())  # Output: Woof!

print(my_cat.name)
print(my_cat.speak())  # Output: Meow!
```

## 2. Polymorphism

Polymorphism means "many forms," and in programming, it refers to methods/functions/operators with the same name that can be executed on many objects or classes.

In the example above, both `Dog` and `Cat` have a method called `speak()`, but they behave differently for each class. This is an example of polymorphism.

We can write code that works with the parent class `Animal` and it will automatically work with any of its child classes.

```python
def make_animal_speak(animal):
    print(animal.speak())

make_animal_speak(my_dog)  # Output: Woof!
make_animal_speak(my_cat)  # Output: Meow!
```

## 3. Encapsulation

Encapsulation is the bundling of data (attributes) and methods that operate on the data into a single unit (a class). It also restricts direct access to some of an object's components.

In Python, we can achieve encapsulation by using "private" attributes. By convention, attributes that are intended for internal use are prefixed with an underscore `_` or a double underscore `__`.

-   **Single Underscore (`_`):** A convention to indicate that a variable is for internal use. It's a hint to the programmer, but it doesn't prevent access.
-   **Double Underscore (`__`):** Triggers name mangling, which makes it harder to access the attribute from outside the class.

```python
class Car:
    def __init__(self, brand):
        self.__brand = brand  # Private attribute
        self._speed = 0       # Protected attribute (by convention)

    def get_brand(self):
        return self.__brand

    def accelerate(self):
        self._speed += 10
        print(f"Speed is now {self._speed} km/h")

my_car = Car("Toyota")

# Accessing the private attribute directly will cause an error
# print(my_car.__brand)

# Accessing it through a method
print(my_car.get_brand())  # Output: Toyota

my_car.accelerate()
```

These advanced OOP concepts are crucial for building robust, scalable, and maintainable software. They are widely used in large-scale applications and software frameworks.
