# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
def clean(text: str, cap: int) -> str:
    flat = " ".join(text.split())
    return flat if len(flat) <= cap else flat[: cap - 1] + "…"
