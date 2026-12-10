from uuid import uuid4

from sqlalchemy import text

from app.database import engine


def create_audit_log(
    user_id: str,
    action: str,
    entity: str,
    entity_id: str
):

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO audit_logs
                (
                    id,
                    user_id,
                    action,
                    entity,
                    entity_id
                )
                VALUES
                (
                    :id,
                    :user_id,
                    :action,
                    :entity,
                    :entity_id
                )
            """),
            {
                "id":
                    str(uuid4()),

                "user_id":
                    user_id,

                "action":
                    action,

                "entity":
                    entity,

                "entity_id":
                    entity_id
            }
        )