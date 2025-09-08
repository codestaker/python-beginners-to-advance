# 4. Concurrency

Concurrency is the execution of multiple tasks at the same time. In Python, there are two main ways to achieve concurrency: threading and multiprocessing. This is an advanced topic, and this lesson will serve as a high-level introduction.

## Threading

Threading is a technique where multiple threads of execution exist within a single process. Each thread shares the same memory space, which makes it easy to share data between them.

Threading is useful for I/O-bound tasks, such as network requests or file operations, where the program has to wait for an external resource.

Here's a simple example using the `threading` module:

```python
import threading
import time

def my_task(name):
    print(f"Thread {name}: starting")
    time.sleep(2)
    print(f"Thread {name}: finishing")

# Create two threads
thread1 = threading.Thread(target=my_task, args=("one",))
thread2 = threading.Thread(target=my_task, args=("two",))

# Start the threads
thread1.start()
thread2.start()

# Wait for both threads to complete
thread1.join()
thread2.join()

print("All threads are done.")
```

Due to Python's Global Interpreter Lock (GIL), threading in CPython does not allow for true parallel execution of Python code on multiple CPU cores. However, it's still very effective for I/O-bound tasks.

## Multiprocessing

Multiprocessing is a technique where multiple processes are created, and each process has its own memory space. This allows you to take full advantage of multiple CPU cores for CPU-bound tasks.

CPU-bound tasks are operations that are computationally intensive, like mathematical calculations or data processing.

Here's a simple example using the `multiprocessing` module:

```python
import multiprocessing
import time

def my_task(name):
    print(f"Process {name}: starting")
    time.sleep(2)
    print(f"Process {name}: finishing")

if __name__ == "__main__":
    # Create two processes
    process1 = multiprocessing.Process(target=my_task, args=("one",))
    process2 = multiprocessing.Process(target=my_task, args=("two",))

    # Start the processes
    process1.start()
    process2.start()

    # Wait for both processes to complete
    process1.join()
    process2.join()

    print("All processes are done.")
```
The `if __name__ == "__main__":` guard is important to prevent issues with child processes on some platforms.

## Threading vs. Multiprocessing

| Feature           | Threading                                  | Multiprocessing                            |
| :---------------- | :----------------------------------------- | :----------------------------------------- |
| **Use Case**      | I/O-bound tasks (e.g., network requests)   | CPU-bound tasks (e.g., calculations)       |
| **Memory**        | Shared memory space                        | Separate memory space for each process     |
| **Parallelism**   | Limited by the GIL (in CPython)            | True parallelism on multiple CPU cores     |
| **Communication** | Easy to share data (but requires locks)    | Requires inter-process communication (IPC) |

Concurrency is a complex topic, but understanding the basics of threading and multiprocessing will allow you to write more efficient and performant Python applications, especially for demanding tasks.
