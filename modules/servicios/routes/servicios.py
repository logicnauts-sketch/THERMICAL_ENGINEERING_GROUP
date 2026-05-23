from flask import Blueprint, render_template

bp = Blueprint(
    "servicios",
    __name__,
    url_prefix="/servicios",
    template_folder="../templates"
)


@bp.route("/")
def index():
    return render_template("servicios/index.html")
