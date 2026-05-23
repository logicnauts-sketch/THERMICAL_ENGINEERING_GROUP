from flask import Blueprint, render_template, request, current_app

from core.mail.sender import send_company_email
from core.utils.validators import required_fields_are_present


bp = Blueprint(
    "cotizacion",
    __name__,
    url_prefix="/cotizacion",
    template_folder="../templates"
)


@bp.route("/", methods=["GET"])
def index():
    return render_template("cotizacion/index.html")


@bp.route("/enviar", methods=["POST"])
def enviar():
    datos = request.form.to_dict()

    # Limpieza básica de espacios
    datos = {
        key: value.strip() if isinstance(value, str) else value
        for key, value in datos.items()
    }

    required_fields = [
        "nombre",
        "empresa",
        "telefono",
        "servicio",
        "descripcion"
    ]

    if not required_fields_are_present(datos, required_fields):
        return render_template(
            "cotizacion/index.html",
            error="Complete los campos requeridos para solicitar la cotización."
        ), 400

    detalle = f"""
Nueva solicitud de cotización

Datos del cliente:
Nombre: {datos.get("nombre")}
Empresa: {datos.get("empresa")}
Teléfono: {datos.get("telefono")}
Correo: {datos.get("correo") or "No indicado"}

Detalles del servicio:
Servicio requerido: {datos.get("servicio")}
Nivel de urgencia: {datos.get("urgencia") or "No indicado"}
Ubicación del trabajo: {datos.get("ubicacion") or "No indicada"}

Descripción:
{datos.get("descripcion")}
"""

    try:
        send_company_email("Nueva solicitud de cotización", detalle)
    except Exception as error:
        current_app.logger.exception("Error enviando correo de cotización: %s", error)

        return render_template(
            "cotizacion/index.html",
            error="No pudimos enviar la solicitud en este momento. Intente nuevamente o contacte directamente por teléfono."
        ), 500

    return render_template(
        "cotizacion/resultado.html",
        datos=datos
    )