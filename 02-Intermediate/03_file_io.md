# 3. File I/O (Input/Output)

File I/O is the process of reading from and writing to files on your computer. Python provides built-in functions to handle file operations, which is essential for tasks like data processing, logging, and configuration management.

## Reading from a File

To read from a file, you first need to open it. The `open()` function is used for this, and it returns a file object.

The recommended way to work with files is using the `with` statement, as it automatically handles closing the file for you, even if errors occur.

Let's say we have a file named `example.txt` with the following content:

```
Hello, this is a text file.
It has multiple lines.
```

Here's how you can read the entire content of the file:

```python
# Open the file in read mode ('r')
with open('example.txt', 'r') as file:
    content = file.read()
    print(content)
```

### Reading a File Line by Line

You can also read a file line by line, which is useful for large files as it doesn't load the entire file into memory at once.

```python
with open('example.txt', 'r') as file:
    for line in file:
        print(line.strip())  # .strip() removes leading/trailing whitespace
```

## Writing to a File

To write to a file, you need to open it in one of the write modes.

-   **Write Mode (`'w'`):** This mode will create a new file if it doesn't exist. If the file does exist, it will overwrite all of its existing content.
-   **Append Mode (`'a'`):** This mode will create a new file if it doesn't exist. If the file exists, it will add the new content to the end of the file.

### Writing to a New File

```python
# Data to write
lines_to_write = ["First line.\n", "Second line.\n", "Third line.\n"]

# Open the file in write mode ('w')
with open('output.txt', 'w') as file:
    file.write("This is a new file.\n")
    file.writelines(lines_to_write)
```

After running this code, a new file named `output.txt` will be created with the specified content.

### Appending to a File

```python
# Open the file in append mode ('a')
with open('output.txt', 'a') as file:
    file.write("This is an appended line.\n")
```

This will add a new line to the end of `output.txt` without overwriting its existing content.

## File Modes

Here's a summary of the most common file modes:

| Mode | Description                                                  |
| :--- | :----------------------------------------------------------- |
| `'r'`  | **Read:** Opens a file for reading. (default mode)           |
| `'w'`  | **Write:** Opens a file for writing. Creates the file if it does not exist or truncates the file if it exists. |
| `'a'`  | **Append:** Opens a file for appending at the end of the file without truncating it. Creates the file if it does not exist. |
| `'r+'` | **Read and Write:** Opens a file for both reading and writing. |
| `'b'`  | **Binary Mode:** Used for non-text files like images or executables. Can be combined with other modes (e.g., `'rb'` or `'wb'`). |

Working with files is a common task in programming, and Python makes it straightforward and efficient.
