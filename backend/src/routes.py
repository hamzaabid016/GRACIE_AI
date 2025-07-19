import os
from fastapi import APIRouter, HTTPException, UploadFile, File, Request
from fastapi.responses import JSONResponse
from .schemas import QueryRequest
from .services.rag_service import  RAGService
from .services.embedding_service import EmbeddingService

router = APIRouter()


@router.post("/ask")
async def ask(request: QueryRequest) -> JSONResponse:
    try:
        query = request.query
        if not query:
            raise ValueError("Missing 'query' in request body.")
        state = {"question": query}
        rag_service = RAGService()
        graph = rag_service.build_graph()
        result = graph.invoke(state)
        return {"result": result["answer"]}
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
    


@router.post("/create-embeddings-batch")
async def create_embeddings_batch():
    try:
        # Path to the docs folder
        docs_folder = "static/docs"
        if not os.path.exists(docs_folder):
            raise HTTPException(status_code=404, detail="Docs folder not found.")

        embedding_service = EmbeddingService()
        results = []
        for filename in os.listdir(docs_folder):
            file_path = os.path.join(docs_folder, filename)
            if os.path.isfile(file_path):
                result = await embedding_service.create_embeddings(file_path)
                results.append({"file": filename, "result": result})

        return {"status": "success", "results": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))