import os
from dotenv import load_dotenv
from langchain.chat_models import init_chat_model
from langchain import hub
from langgraph.graph import START, StateGraph
from langchain_core.prompts import ChatPromptTemplate
from typing import List

from ..schemas import State
from .base import BaseService
from static.prompts.prompt import SYSTEM_PROMPT

load_dotenv()

GOOGLE_API_KEY = os.getenv("GEMINI_API_KEY")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
class RAGService(BaseService):
    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY")
        self.vector_store = self._get_vector_store()
        self.llm = self._get_gemini_llm()

    def _get_gemini_llm(self):
        return init_chat_model(
            "gemini-2.0-flash",
            model_provider="google_genai",
        )

    def _get_openai_llm(self):
        return init_chat_model(
            model = init_chat_model("gpt-4o-mini", model_provider="openai")
        )
    def retrieve(self, state: State):
        retrieved_docs = self.vector_store.similarity_search(state["question"], k=4)
        return {"context": retrieved_docs}

    def _get_prompt(self, question, context, history: List[dict]):
        template = ChatPromptTemplate.from_template(SYSTEM_PROMPT)

        formatted_history = ""
        for msg in history:
            sender = "User" if msg["sender"] == "user" else "Assistant"
            formatted_history += f"**{sender}:** {msg['content']}\n\n"

        prompt = template.format_messages(question= question, context=context, history=formatted_history)
        return prompt

    def generate(self, state: State):
        docs_content = "\n\n".join(doc.page_content for doc in state["context"])
        prompt = self._get_prompt(state["question"], docs_content, state["history"])
        response = self.llm.invoke(prompt)
        return {"answer": response.content}


    def build_graph(self):
        graph_builder = StateGraph(State).add_sequence([self.retrieve, self.generate])
        graph_builder.add_edge(START, "retrieve")
        return graph_builder.compile()
   
    def generate_title(self, question: str, answer: str) -> str:
        """
        Generate a short 2–3 word plain title using the LLM based on the Q&A.
        Instructs the model to avoid any formatting, quotes, or special characters.
        """
        title_prompt = (
            "Generate a very short (2 to 3 words) descriptive title for this conversation. "
            "Only return plain text. Do not use any punctuation, quotes, asterisks, or markdown formatting. "
            f"Q: {question}\nA: {answer}"
        )
        
        prompt = ChatPromptTemplate.from_messages([
            ("system", "You are a helpful assistant."),
            ("user", title_prompt)
        ])
        
        messages = prompt.format_messages()
        response = self.llm.invoke(messages)
        
        return response.content.strip()