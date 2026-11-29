# free signals: https://194-242-56-10.sslip.io/m/gh
from fastapi import APIRouter

router = APIRouter(tags=["system"])


@router.get("/")
def get_version() -> dict[str, str]:
    return {"version": "1.0"}
