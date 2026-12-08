from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class CustomerInfo(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    company: str | None = Field(default=None, max_length=160)
    phone: str | None = Field(default=None, max_length=40)
    country: str | None = Field(default=None, max_length=100)
    buyer_type: str | None = Field(default=None, max_length=100)


class OrderItemInput(BaseModel):
    product_id: str = Field(min_length=1, max_length=80)
    quantity: int = Field(ge=1, le=10000)
    # stem = cada unidad es un tallo; bunch = cada unidad es un ramo.
    unit_type: Literal["stem", "bunch"] = "stem"


class OrderCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    order_type: Literal["retail", "wholesale"]
    customer: CustomerInfo
    items: list[OrderItemInput] = Field(min_length=1, max_length=30)
    notes: str | None = Field(default=None, max_length=2000)
