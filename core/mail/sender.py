def send_company_email(subject: str, body: str) -> bool:
    """Servicio base para envío de correo.

    Por ahora queda como punto centralizado.
    Luego aquí se integra SMTP, yagmail o Flask-Mail.
    """
    print("Correo pendiente de configuración")
    print(f"Asunto: {subject}")
    print(body)
    return True
