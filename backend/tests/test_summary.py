from decimal import Decimal

from app.services.summary_service import get_summary


class Result:
    def __init__(self, rows):
        self.rows = rows

    def keys(self):
        return list(self.rows[0]) if self.rows else []

    def fetchall(self):
        return [tuple(row.values()) for row in self.rows]


class Session:
    def execute(self, statement):
        sql = str(statement)
        if "AS customers" in sql:
            return Result([{"customers": 2, "orders": 3, "revenue": Decimal("30.005"), "average_order": 10.0017}])
        if "date_trunc" in sql:
            return Result([{"month": "Jan 26", "revenue": Decimal("30.005")}])
        return Result([])


def test_summary_is_rounded_plain_numbers():
    summary = get_summary(Session())
    assert summary["customers"] == 2
    assert summary["average_order"] == 10.0
    assert isinstance(summary["revenue"], float)
    assert summary["monthly"] == [{"month": "Jan 26", "revenue": 30.0}]
