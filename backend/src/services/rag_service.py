import os
from dotenv import load_dotenv
from langchain.chat_models import init_chat_model
from langchain import hub
from langgraph.graph import START, StateGraph
from ..schemas import State
from .base import BaseService

load_dotenv()
GOOGLE_API_KEY = os.getenv("GEMINI_API_KEY")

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

    def retrieve(self, state: State):
        retrieved_docs = self.vector_store.similarity_search(state["question"])
        return {"context": retrieved_docs}

    def generate(self, state: State):
        prompt = hub.pull("rlm/rag-prompt")
        docs_content = "\n\n".join(doc.page_content for doc in state["context"])
        messages = prompt.invoke({"question": state["question"], "context": docs_content})
        response = self.llm.invoke(messages)
        return {"answer": response.content}


    def build_graph(self):
        graph_builder = StateGraph(State).add_sequence([self.retrieve, self.generate])
        graph_builder.add_edge(START, "retrieve")
        return graph_builder.compile()
