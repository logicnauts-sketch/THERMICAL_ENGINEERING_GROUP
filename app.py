# app.py

from flask import Flask, redirect, url_for

from modules.home.routes import home
from modules.empresa.routes import empresa
from modules.servicios.routes import servicios
from modules.productos.routes import productos
from modules.cotizacion.routes import cotizacion
from modules.contacto.routes import contacto


def create_app():
    app = Flask(__name__)
    app.config.from_object("config.Config")

    app.register_blueprint(home.bp)
    app.register_blueprint(empresa.bp)
    app.register_blueprint(servicios.bp)
    app.register_blueprint(productos.bp)
    app.register_blueprint(cotizacion.bp)
    app.register_blueprint(contacto.bp)

    @app.route("/")
    def root():
        return redirect(url_for("home.index"))

    return app


app = create_app()


if __name__ == "__main__":
    app.run(debug=True)