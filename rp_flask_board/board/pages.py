from flask import (
    Blueprint, flash, g, redirect, render_template, request, url_for
)
from werkzeug.exceptions import abort

from .db import get_db

bp = Blueprint('pages', __name__)

@bp.route('/')
def index():
    db = get_db()
    posts = db.execute(
        'SELECT p.id, title, content, created FROM post p'
        ' ORDER BY created DESC'
    ).fetchall()
    return render_template('pages/index.html', posts=posts)

@bp.route('/create', methods=('GET', 'POST'))
def create():
    if request.method == 'POST':
        title = request.form['title']
        content = request.form['content']
        error = None

        if not title:
            error = 'Title is required.'

        if error is not None:
            flash(error)
        else:
            db = get_db()
            db.execute(
                'INSERT INTO post (title, content)'
                ' VALUES (?, ?)',
                (title, content)
            )
            db.commit()
            flash('Post created successfully!')
            return redirect(url_for('pages.index'))

    return render_template('pages/create.html')

@bp.route("/about")
def about():
    return render_template("pages/about.html")
