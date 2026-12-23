from types import SimpleNamespace

import pytest

from app.services import llm_service
from app.services.llm_service import LLMUnavailable, generate_sql


def fake_client(reply=None, error=None):
    calls = []

    def create(**kwargs):
        calls.append(kwargs)
        if error:
            raise error
        message = SimpleNamespace(content=reply)
        return SimpleNamespace(choices=[SimpleNamespace(message=message)])

    client = SimpleNamespace(chat=SimpleNamespace(completions=SimpleNamespace(create=create)))
    client.calls = calls
    return client


def test_returns_the_model_sql_without_markdown_fences(monkeypatch):
    client = fake_client("```sql\nSELECT name FROM customers\n```")
    monkeypatch.setattr(llm_service, "client", client)
    assert generate_sql("names?") == "SELECT name FROM customers"
    assert client.calls[0]["model"] == "openai/gpt-oss-120b"


def test_a_missing_key_is_an_error_not_a_made_up_answer(monkeypatch):
    monkeypatch.setattr(llm_service, "client", None)
    with pytest.raises(LLMUnavailable, match="API key"):
        generate_sql("names?")


def test_a_failed_request_is_an_error_not_a_made_up_answer(monkeypatch):
    error = RuntimeError("secret detail")
    error.status_code = 401
    monkeypatch.setattr(llm_service, "client", fake_client(error=error))
    with pytest.raises(LLMUnavailable, match="HTTP 401") as raised:
        generate_sql("names?")
    assert "secret detail" not in str(raised.value)


def test_an_empty_reply_is_an_error(monkeypatch):
    monkeypatch.setattr(llm_service, "client", fake_client(None))
    with pytest.raises(LLMUnavailable, match="empty"):
        generate_sql("names?")
