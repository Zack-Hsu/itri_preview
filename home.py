from flask import Flask, render_template, request,send_from_directory
from selenium import webdriver

app = Flask(__name__)

@app.route('/')


@app.route('/<path:filename>')
def custom_static(filename):
    return send_from_directory('out', filename)


if __name__ == '__main__':
    app.run(debug=True)