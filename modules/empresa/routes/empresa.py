from flask import Blueprint, render_template

bp = Blueprint(
    "empresa",
    __name__,
    url_prefix="/empresa",
    template_folder="../templates"
)


@bp.route("/")
def index():
    return render_template("empresa/index.html")
