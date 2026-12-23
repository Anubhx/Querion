import re

# Read left to right, so a quote inside a comment, or the other way round, cannot hide code.
_TOKENS = re.compile(r"""'(?:[^']|'')*'|"(?:[^"]|"")*"|--|/\*""")

_BLOCKED = re.compile(
    r"\b(DROP|DELETE|UPDATE|INSERT|ALTER|TRUNCATE|EXEC|CREATE|GRANT|REVOKE|COPY|INTO|CALL|DO"
    r"|MERGE|VACUUM|SET|LOCK|set_config|pg_\w+|dblink\w*|lo_\w+)\b",
    re.IGNORECASE,
)


def is_safe_query(sql: str) -> bool:
    """
    True only for a single SELECT that does not write, change settings or call server functions.

    This is a first line of defence. The query also runs in a read-only transaction.
    """
    sql_clean = sql.strip().removesuffix(";")

    # Backslash escapes would let a string end somewhere this check does not expect.
    if "\\" in sql_clean or not re.match(r"(?i)SELECT\b", sql_clean):
        return False

    comments = []

    def mask(match):
        token = match.group()
        if token.startswith("'"):
            return "''"
        if token.startswith('"'):
            return token.replace("'", "")
        comments.append(token)
        return token

    code = _TOKENS.sub(mask, sql_clean)
    code_without_strings = code.replace("''", " ")
    if comments or ";" in code_without_strings or "$" in code_without_strings:
        return False

    return not _BLOCKED.search(code_without_strings)

def inject_limit(sql: str, limit: int = 100) -> str:
    """
    Injects a LIMIT clause if one is missing.
    """
    sql_clean = sql.strip()
    if sql_clean.endswith(';'):
        sql_clean = sql_clean[:-1].strip()
        
    if not re.search(r'(?i)\bLIMIT\b', sql_clean):
        sql_clean = f"{sql_clean} LIMIT {limit}"
        
    return sql_clean
