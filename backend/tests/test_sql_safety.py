import pytest

from app.services.query_service import execute_query
from app.services.sql_validator import is_safe_query


@pytest.mark.parametrize("sql", [
    "SELECT * FROM customers",
    "select name from customers limit 5;",
    "SELECT * FROM customers WHERE name = 'a; DROP TABLE x -- not code'",
    "SELECT to_char(created_at, 'Mon') AS month, COUNT(*) FROM orders GROUP BY month",
])
def test_plain_reads_are_allowed(sql):
    assert is_safe_query(sql)


@pytest.mark.parametrize("sql", [
    "SELECT 1; CREATE TABLE x(a int);",
    "SELECT 1; GRANT ALL ON customers TO public;",
    "SELECT 1; COMMIT; DROP TABLE orders",
    "SELECT * INTO stolen FROM customers",
    "SELECTx",
    "SELECT pg_sleep(100)",
    'SELECT "pg_read_file"(\'/etc/passwd\')',
    "SELECT set_config('statement_timeout', '0', false)",
    "SELECT 1 --'\n; DROP TABLE orders; --'",
    'SELECT 1 AS "\'"; DROP TABLE orders; --\'',
    "SELECT E'\\''; DROP TABLE orders; --'",
    "SELECT $$'$$; DROP TABLE orders; --'",
    "SELECT /* ' */ 1; DROP TABLE orders",
])
def test_everything_else_is_refused(sql):
    assert not is_safe_query(sql)


def test_the_database_is_told_to_run_it_read_only():
    class Result:
        def keys(self):
            return ["n"]

        def fetchall(self):
            return [(1,)]

    class Session:
        def __init__(self):
            self.ran = []

        def execute(self, statement):
            self.ran.append(str(statement))
            return Result()

    db = Session()
    assert execute_query(db, "SELECT 1 AS n") == [{"n": 1}]
    assert db.ran == [
        "SET TRANSACTION READ ONLY",
        "SET LOCAL statement_timeout = 5000",
        "SELECT 1 AS n",
    ]
