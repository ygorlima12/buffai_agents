from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import agents, prompts, whatsapp
from app.config import get_settings

settings = get_settings()

app = FastAPI(
    title="BuffAI API",
    description="API para gerenciamento de agentes de IA para WhatsApp",
    version="1.0.0",
    debug=settings.debug,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(agents.router, prefix="/api/agents", tags=["agents"])
app.include_router(prompts.router, prefix="/api/prompts", tags=["prompts"])
app.include_router(whatsapp.router, prefix="/api/whatsapp", tags=["whatsapp"])


@app.get("/")
async def root():
    return {
        "message": "BuffAI API",
        "version": "1.0.0",
        "docs": "/docs",
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "app.main:app",
        host=settings.api_host,
        port=settings.api_port,
        reload=settings.debug,
    )
