@echo off
set FLASK_APP=board
venv\Scripts\flask init-db
venv\Scripts\flask run
