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

            for split in all_splits:
                split.metadata["file_path"] = file_path

            _ = self.vector_store.add_documents(documents=all_splits)
            return {"status": "success", "num_chunks": len(all_splits)}
    
    async def delete_embeddings(self, file_path: str):
        try:
            # Use file_path to filter and delete from vector DB
            self.vector_store.delete(
                where={"file_path": file_path}
            )
            return {"status": "success", "message": f"Embeddings deleted for {file_path}"}
        except Exception as e:
            return {"status": "error", "message": str(e)}