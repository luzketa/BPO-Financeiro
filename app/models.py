from sqlalchemy import Column
from sqlalchemy import String
from sqlalchemy import Date
from sqlalchemy import Numeric
from sqlalchemy import ForeignKey

from sqlalchemy.dialects.postgresql import UUID

from .database import Base


class Company(Base):
    __tablename__ = "companies"

    id = Column(UUID(as_uuid=True), primary_key=True)

    legal_name = Column(String(180))
    trade_name = Column(String(180))
    tax_id = Column(String(20))


class FinancialCategory(Base):
    __tablename__ = "financial_categories"

    id = Column(UUID(as_uuid=True), primary_key=True)

    company_id = Column(
        UUID(as_uuid=True),
        ForeignKey("companies.id")
    )

    name = Column(String(150))
    direction = Column(String(20))
    dre_group = Column(String(100))


class FinancialEntry(Base):
    __tablename__ = "financial_entries"

    id = Column(UUID(as_uuid=True), primary_key=True)

    company_id = Column(
        UUID(as_uuid=True),
        ForeignKey("companies.id")
    )

    category_id = Column(
        UUID(as_uuid=True),
        ForeignKey("financial_categories.id")
    )

    description = Column(String(255))

    amount = Column(
        Numeric(15,2)
    )

    competence_date = Column(Date)

    settled_at = Column(Date)

    status = Column(String(20))