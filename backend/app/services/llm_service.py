import os
import logging
from dotenv import load_dotenv

load_dotenv()

from groq import Groq

# Groq retires models, so the name can be changed without a code release.
MODEL = os.getenv("LLM_MODEL") or "openai/gpt-oss-120b"


class LLMUnavailable(Exception):
    """The model could not be asked. The message is safe to show to users."""

def _make_client():
    api_key = os.getenv("LLM_API_KEY", "")
    if api_key and api_key != "your_key_here":
        try:
            logging.info("Groq client initialised ✅")
            return Groq(api_key=api_key)
        except Exception as e:
            logging.error(f"Failed to initialize Groq client: {e}")
    logging.warning("No valid LLM_API_KEY — questions will return an error.")
    return None

client = _make_client()

def generate_sql(question: str) -> str:
    """
    Converts a natural language question into a PostgreSQL SELECT query.
    Raises LLMUnavailable rather than answering with a query nobody asked for.
    """
    if not client:
        raise LLMUnavailable("The AI model is not set up: no API key is configured.")

    prompt = f"""Convert the user question into a PostgreSQL SQL query.

Schema:
- customers(id, name, city)
- orders(id, customer_id, amount, created_at)

Rules:
- Only SELECT queries allowed
- No explanations, output SQL only

Question: {question}

SQL:"""

    try:
        completion = client.chat.completions.create(
            model=MODEL,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are a PostgreSQL expert. "
                        "Output ONLY valid SQL — no markdown, no backticks, no commentary."
                    ),
                },
                {"role": "user", "content": prompt},
            ],
            temperature=0.1,
            # Reasoning tokens count towards this limit.
            max_completion_tokens=1024,
            reasoning_effort="low",
        )
        content = completion.choices[0].message.content
    except Exception as e:
        logging.error(f"Groq API error: {e}")
        code = getattr(e, "status_code", None)
        detail = f" (HTTP {code})" if code else ""
        raise LLMUnavailable(f"The AI model request failed{detail}. Please try again later.") from e

    sql = (content or "").strip()

    # Strip accidental markdown fences
    for fence in ("```sql", "```"):
        if sql.startswith(fence):
            sql = sql[len(fence):]
        if sql.endswith("```"):
            sql = sql[:-3]

    if not sql.strip():
        raise LLMUnavailable("The AI model sent back an empty reply. Try rewording the question.")

    return sql.strip()
