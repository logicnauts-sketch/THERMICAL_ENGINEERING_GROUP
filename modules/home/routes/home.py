# modules/home/routes/home.py

from flask import Blueprint, render_template


bp = Blueprint(
    "home",
    __name__,
    url_prefix="/home",
    template_folder="../templates"
)


@bp.route("/", strict_slashes=False)
def index():
    return render_template("home/index.html")