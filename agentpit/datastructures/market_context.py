# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
from pydantic import BaseModel


class MarketContext(BaseModel):
    eventTitle: str | None = None
    endDate: int | None = None
    resolvedAt: int | None = None
    winner: str | None = None
    kickoff: int | None = None
    trading: bool | None = None
