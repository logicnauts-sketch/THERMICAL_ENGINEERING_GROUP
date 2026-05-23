from flask import Blueprint, render_template

bp = Blueprint(
    "contacto",
    __name__,
    url_prefix="/contacto",
    template_folder="../templates"
)


@bp.route("/")
def index():
    return render_template("contacto/index.html")
