from fastapi import FastAPI
from sqlalchemy import text

from app.database import engine

from app.routers.companies import router as companies_router

from app.routers.categories import router as categories_router

from app.routers.entries import router as entries_router

from app.routers.payables import router as payables_router

from app.routers.receivables import router as receivables_router

from app.routers.auth import router as auth_router

from app.routers.users import (router as users_router)

from app.routers.dashboard import (router as dashboard_router)

from app.routers.cashflow import (router as cashflow_router)

from app.routers.bank_accounts import (router as bank_accounts_router)

from app.routers.bank_transactions import (router as bank_transactions_router)

from app.routers.uploads import (router as uploads_router)

from app.routers.reconciliation import router as reconciliation_router

from app.routers.executive_dashboard import router as executive_dashboard_router

from app.routers.reports import router as reports_router

from app.routers.audit import router as audit_router

from app.routers.system import router as system_router

from app.routers.cost_centers import router as cost_centers_router

from app.routers.company_settings import router as company_settings_router

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="BPO Financeiro",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(companies_router)

app.include_router(categories_router)

app.include_router(entries_router)

app.include_router(payables_router)

app.include_router(receivables_router)

app.include_router(auth_router)

app.include_router(users_router)

app.include_router(dashboard_router)

app.include_router(cashflow_router)

app.include_router(bank_accounts_router)

app.include_router(bank_transactions_router)

app.include_router(uploads_router)

app.include_router(reconciliation_router)

app.include_router(executive_dashboard_router)

app.include_router(reports_router)

app.include_router(audit_router)

app.include_router(system_router)

app.include_router(cost_centers_router)

app.include_router(company_settings_router)

@app.get("/")
def root():
    return {
        "status": "online",
        "sistema": "BPO Financeiro"
    }


@app.get("/health")
def health():

    with engine.connect() as conn:
        conn.execute(text("SELECT 1"))

    return {
        "database": "ok",
        "api": "ok"
    }
