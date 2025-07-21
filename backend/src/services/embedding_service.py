from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import PyPDFLoader
from .base import BaseService

class EmbeddingService(BaseService):
    async def create_embeddings(self, file_path):
            loader = PyPDFLoader(file_path)
            pages = []
            async for page in loader.alazy_load():
                pages.append(page)
            text_splitter = RecursiveCharacterTextSplitter(
                            chunk_size=1500,
                            chunk_overlap=200,
                            add_start_index=True,
                            )
            all_splits = text_splitter.split_documents(pages)
            print(all_splits)
            _ = self.vector_store.add_documents(documents=all_splits)
            return {"status": "success", "num_chunks": len(all_splits)}