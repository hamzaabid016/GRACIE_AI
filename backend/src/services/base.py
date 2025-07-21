
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings

class BaseService():
    def __init__(self):
        self.vector_store = self._get_vector_store()

    def _get_vector_store(self):
        embeddings = GoogleGenerativeAIEmbeddings(model="models/embedding-001")
        vector_store = Chroma(
            collection_name="example_collection",
            embedding_function=OpenAIEmbeddings(),
            persist_directory="./embeddings/chroma_langchain_db",
        )
        return vector_store