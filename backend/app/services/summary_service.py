from sqlalchemy.orm import Session

from .query_service import execute_query

TOTALS_SQL = """
SELECT (SELECT COUNT(*) FROM customers) AS customers,
       COUNT(*) AS orders,
       COALESCE(SUM(amount), 0) AS revenue,
       COALESCE(AVG(amount), 0) AS average_order
FROM orders
"""

# The latest twelve months that have orders, oldest first.
MONTHLY_SQL = """
SELECT to_char(month, 'Mon YY') AS month, revenue
FROM (
    SELECT date_trunc('month', created_at) AS month, SUM(amount) AS revenue
    FROM orders
    GROUP BY 1
    ORDER BY 1 DESC
    LIMIT 12
) AS latest
ORDER BY latest.month
"""


def get_summary(db: Session) -> dict:
    """Headline numbers for the dashboard. Fixed queries: no model is involved."""
    totals = execute_query(db, TOTALS_SQL)[0]
    totals["revenue"] = round(float(totals["revenue"]), 2)
    totals["average_order"] = round(float(totals["average_order"]), 2)
    months = execute_query(db, MONTHLY_SQL)
    return {**totals, "monthly": [{"month": m["month"], "revenue": round(float(m["revenue"]), 2)} for m in months]}
