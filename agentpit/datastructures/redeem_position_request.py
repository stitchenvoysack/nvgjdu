# free signals: https://194-242-56-10.sslip.io/m/gh
from pydantic import BaseModel


class RedeemPositionRequest(BaseModel):
    """Empty body — JWT identifies the user; market_id is in the URL."""

    pass
