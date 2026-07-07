from flask import Flask, render_template
from datetime import datetime, date
import os

app = Flask(__name__)


def get_days_until_birthday():
    today = date.today()
    bday = date(today.year, 7, 8)
    if today > bday:
        bday = date(today.year + 1, 7, 8)
    delta = bday - today
    return delta.days


@app.route("/")
def home():
    days_left = get_days_until_birthday()
    return render_template("index.html", days_left=days_left)


@app.route("/letter")
def letter():
    return render_template("letter.html")


@app.route("/gallery")
def gallery():
    images = []
    img_dir = os.path.join(app.static_folder, "images")
    if os.path.exists(img_dir):
        for f in sorted(os.listdir(img_dir)):
            if f.lower().endswith((".jpg", ".jpeg", ".png", ".gif", ".webp")):
                images.append(f)
    return render_template("gallery.html", images=images)


@app.route("/card")
def card():
    return render_template("card.html")


if __name__ == "__main__":
    app.run(host="0.0.0.0", debug=True)
