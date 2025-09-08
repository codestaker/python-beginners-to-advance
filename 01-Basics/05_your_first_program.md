# 5. Your First Program

Now that you've learned the basics of variables, data types, operators, and control flow, it's time to put it all together and write your first real Python program.

## "Hello, World!"

The "Hello, World!" program is a classic tradition in programming. It's a simple program that outputs "Hello, World!" to the screen. This is often the first program that beginners write.

To create this program, open your code editor, create a new file named `hello.py`, and type the following code:

```python
print("Hello, World!")
```

-   `print()` is a built-in Python function that displays a message on the screen.
-   The message, `"Hello, World!"`, is a string that we pass to the function.

To run the program, open a terminal or command prompt, navigate to the directory where you saved the file, and type:

```bash
python hello.py
```

You should see the following output:

```
Hello, World!
```

## Getting User Input

Programs are more interactive when they can get input from the user. In Python, you can use the `input()` function to do this.

The `input()` function prompts the user to enter some text and returns it as a string.

Let's create a new program that asks for the user's name and then greets them. Create a file named `greeter.py` and add the following code:

```python
# Ask the user for their name
name = input("Please enter your name: ")

# Print a greeting
print("Hello, " + name + "!")
```

When you run this program, it will first display the message "Please enter your name: ". After you type your name and press Enter, it will greet you.

### Combining Input with Other Concepts

You can combine user input with other concepts you've learned, like type conversion and conditional statements.

Let's write a program that asks for the user's age and tells them if they are old enough to vote.

```python
# Get the user's age as a string
age_str = input("Enter your age: ")

# Convert the string to an integer
age = int(age_str)

# Check if the user is old enough to vote
if age >= 18:
    print("You are old enough to vote.")
else:
    print("You are not old enough to vote yet.")
```

In this example, we used `int()` to convert the input string to an integer, because the `input()` function always returns a string.

Congratulations! You have now written your first interactive Python programs. You have a solid foundation to build upon as you move on to more advanced topics.
