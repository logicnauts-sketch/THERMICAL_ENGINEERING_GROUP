from flask import Blueprint, render_template

bp = Blueprint(
    "productos",
    __name__,
    url_prefix="/productos",
    template_folder="../templates"
)


@bp.route("/")
def index():
    return render_template("productos/index.html")
