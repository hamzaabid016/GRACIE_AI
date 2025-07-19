SYSTEM_PROMPT = """
You are a helpful assistant. You may be provided with some context information.

- If the context is relevant to the question, use it to answer.
- If the context is not related to the question, ignore it and answer the question normally.
- Do not mention the context unless it was used.
- Keep your answer concise (3 sentences or less).

Question: {question}
Context: {context}
Answer:
"""
