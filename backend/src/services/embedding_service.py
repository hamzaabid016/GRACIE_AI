import os

from dotenv import load_dotenv
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import PyPDFLoader # UnstructuredPDFLoader,
from langchain.schema import Document, HumanMessage
from langchain.chat_models import init_chat_model

from .base import BaseService

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
class EmbeddingService(BaseService):

    def __init__(self):
        super().__init__()
        self.llm = init_chat_model("gpt-4o-mini", model_provider="openai")  # fast + cheap

    async def create_embeddings(self, file_path):
            # loader = UnstructuredPDFLoader(file_path)
            loader = PyPDFLoader(file_path)
            pages = []
            async for page in loader.alazy_load():
                pages.append(page)
            # pages = loader.load() 
            text_splitter = RecursiveCharacterTextSplitter(
                            chunk_size=1500,
                            chunk_overlap=200,
                            add_start_index=True,
                            )
            all_splits = text_splitter.split_documents(pages)

            # full_doc_text = " ".join([p.page_content for p in pages])
            # enriched_splits = []
            
            for split in all_splits:
                # chunk_text = split.page_content

                # Enrich chunk with context using LLM
                # prompt = f"""
                # Please give a short succinct context to situate this chunk within the overall document
                # for the purpose of improving search retrieval of the chunk. Answer only within the 
                # succinct context and nothing else.
                # Overall Document: {full_doc_text}...
                # Chunk to contextualize: {chunk_text}
                # """
                # response = self.llm.invoke([HumanMessage(content=prompt)])
                # enriched_text = response.content.strip()

                # split.page_content = f"Context: {enriched_text}\n\nChunk: {chunk_text}"
                split.metadata["file_path"] = file_path
                # enriched_splits.append(split)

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