import os
from fastapi import APIRouter, HTTPException, UploadFile, File
from .schemas import QueryRequest
from .services.rag_service import  RAGService
from .services.embedding_service import EmbeddingService


router = APIRouter()


@router.post("/ask")
async def ask(request: QueryRequest):
    try:
        state = {"question": request.query}
        rag_service = RAGService()
        graph = rag_service.build_graph()
        result = graph.invoke(state)
        return {"result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@router.post("/create-embeddings")
async def embeddings(file: UploadFile = File(...)):
    try:
        # Ensure the directory exists
        save_dir = "static/docs"
        os.makedirs(save_dir, exist_ok=True)
        
        # Save the uploaded file
        file_path = os.path.join(save_dir, file.filename)
        with open(file_path, "wb") as f:
            content = await file.read()
            f.write(content)
        
        embedding_service = EmbeddingService()
        result = await embedding_service.create_embeddings(file_path)
        return {"result": result, "file_path": file_path}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))