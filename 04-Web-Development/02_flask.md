# 2. Flask

Flask is a micro web framework for Python. It's called a "micro" framework because it's lightweight and doesn't come with a lot of built-in tools or libraries. This makes it very flexible and easy to get started with.

## Getting Started

First, you need to install Flask. You can do this using `pip`, the Python package installer.

```bash
pip install Flask
```

## Your First Flask Application

Creating a web application with Flask is very simple. Here's a "Hello, World!" example:

Create a file named `app.py`:

```python
from flask import Flask

# Create a Flask application instance
app = Flask(__name__)

# Define a route for the home page
@app.route('/')
def hello_world():
    return 'Hello, World!'

# Run the application
if __name__ == '__main__':
    app.run(debug=True)
```

-   **`from flask import Flask`:** Imports the `Flask` class.
-   **`app = Flask(__name__)`:** Creates an instance of the `Flask` class.
-   **`@app.route('/')`:** This is a decorator that tells Flask which URL should trigger our function. `/` is the root URL of the site.
-   **`hello_world()`:** This is the function that will be executed when a user visits the `/` URL. It returns the text that will be displayed in the browser.
-   **`app.run(debug=True)`:** This runs the application. `debug=True` will enable debug mode, which provides helpful error messages and automatically reloads the server when you make changes.

To run this application, open a terminal, navigate to the directory where you saved `app.py`, and run:

```bash
python app.py
```

You will see output telling you that the server is running. Open your web browser and go to `http://127.0.0.1:5000/`. You should see "Hello, World!".

## Routing

Routing is the process of mapping URLs to functions. You can create different routes for different pages of your website.

```python
@app.route('/about')
def about():
    return 'This is the about page.'

@app.route('/user/<username>')
def show_user_profile(username):
    return f'User: {username}'
```

## Templates

So far, we've been returning simple strings. For real websites, you'll want to return HTML pages. Flask uses the Jinja2 templating engine for this.

First, create a directory named `templates` in the same directory as your `app.py` file. Inside `templates`, create a file named `index.html`:

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Flask App</title>
</head>
<body>
    <h1>Hello, {{ name }}!</h1>
</body>
</html>
```

Now, modify your `app.py` to render this template:

```python
from flask import Flask, render_template

app = Flask(__name__)

@app.route('/hello/<name>')
def hello(name):
    return render_template('index.html', name=name)
```

-   **`render_template()`:** This function finds the template in the `templates` folder and renders it.
-   We are passing a variable `name` to the template. In the template, `{{ name }}` is a placeholder that will be replaced with the value of the `name` variable.

Flask is a great way to get started with web development in Python. It's simple, flexible, and has a large and active community.
