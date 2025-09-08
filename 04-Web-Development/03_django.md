# 3. Django

Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design. It's known for its "batteries-included" philosophy, which means it comes with a lot of built-in features, such as an Object-Relational Mapper (ORM), an admin interface, and authentication.

## Getting Started

First, you need to install Django.

```bash
pip install Django
```

## Creating a Django Project

Django has a command-line tool called `django-admin` that you can use to create a new project.

```bash
django-admin startproject myproject
```

This will create a `myproject` directory with the following structure:

```
myproject/
    manage.py
    myproject/
        __init__.py
        settings.py
        urls.py
        asgi.py
        wsgi.py
```

-   **`manage.py`:** A command-line utility for interacting with your project.
-   **`myproject/`:** The actual Python package for your project.
-   **`settings.py`:** Configuration for your Django project.
-   **`urls.py`:** The URL declarations for your project.

To run the development server, navigate into the `myproject` directory and run:

```bash
python manage.py runserver
```

You can then view your project at `http://127.0.0.1:8000/`.

## Django Apps

In Django, a project is a collection of applications. An app is a web application that does something – e.g., a blog, a database of public records, or a simple poll app.

To create a new app, use `manage.py`:

```bash
python manage.py startapp myapp
```

## Models

A model is the single, definitive source of information about your data. It contains the essential fields and behaviors of the data you’re storing. Django uses an ORM to map your models to a database.

Here's an example of a simple model in `myapp/models.py`:

```python
from django.db import models

class Post(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    pub_date = models.DateTimeField('date published')
```

## Views and Templates

A view function, or "view," is a Python function that takes a web request and returns a web response. The response can be the HTML contents of a web page, a redirect, a 404 error, an XML document, or an image.

Templates are used to generate the HTML. Django has its own templating language.

## The Admin Site

One of Django's most powerful features is its automatic admin interface. It reads metadata from your models to provide a powerful and production-ready interface for site administrators to manage content.

## Flask vs. Django

| Feature           | Flask                                      | Django                                     |
| :---------------- | :----------------------------------------- | :----------------------------------------- |
| **Philosophy**    | Micro-framework, lightweight, flexible     | "Batteries-included," full-featured        |
| **Learning Curve**| Easier for beginners                       | Steeper learning curve                     |
| **Use Case**      | Small to medium-sized applications, APIs   | Large, complex applications                |
| **Built-in Features** | Minimal, relies on extensions            | ORM, admin, authentication, etc.           |

Django is a robust framework that's great for building large and complex web applications. Its built-in features can save you a lot of time and effort.
