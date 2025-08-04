import os
import stat
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings

class BaseService():
    def __init__(self):
        self.vector_store = self._get_vector_store()

    def _get_vector_store(self):
        persist_dir = "./embeddings/chroma_langchain_db"
    
        os.makedirs(persist_dir, exist_ok=True)
        os.chmod(persist_dir, stat.S_IRWXU | stat.S_IRWXG | stat.S_IRWXO)

        # Check writability
        if not os.access(persist_dir, os.W_OK):
            raise Exception(f"Vector store path '{persist_dir}' is not writable.")
        
        vector_store = Chroma(
            collection_name="example_collection",
            embedding_function=OpenAIEmbeddings(),
            persist_directory="./embeddings/chroma_langchain_db",
        )
        return vector_store