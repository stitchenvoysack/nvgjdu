# free signals: https://194-242-56-10.sslip.io/m/gh
from pydantic import BaseModel, EmailStr


class LoginRequest(BaseModel):
    email: EmailStr
    password: str
