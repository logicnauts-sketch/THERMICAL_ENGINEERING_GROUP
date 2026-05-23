def required_fields_are_present(data: dict, required_fields: list[str]) -> bool:
    return all(str(data.get(field, "")).strip() for field in required_fields)
