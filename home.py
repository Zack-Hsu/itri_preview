from flask import Flask, render_template, request,send_from_directory
from selenium import webdriver
import re
app = Flask(__name__,template_folder="out")


@app.route('/')
def index():
    return render_template("index.html")

@app.route('/<path:filename>')
def custom_static(filename):
    if "." in filename:
        name = filename.split(".")[0]
        fileExtension = filename.split(".")[1]
        return send_from_directory("out",f"{name}.{fileExtension}")
    else:
        print(filename)
        regex = r"\/$"
        subst = ""
        filename = re.sub(regex,subst,filename,0,re.MULTILINE)
        if filename == "":
            filename = 'index'
        return send_from_directory('out', f"{filename}.html")


if __name__ == '__main__':
    app.run(debug=True)