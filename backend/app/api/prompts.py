from fastapi import APIRouter, HTTPException
from app.models.agent import PromptGenerationRequest, PromptGenerationResponse
from app.services.prompt_generator import PromptGenerator

router = APIRouter()


@router.post("/generate", response_model=PromptGenerationResponse)
async def generate_prompt(request: PromptGenerationRequest):
    """
    Gera um prompt otimizado baseado nas respostas do usuário
    """
    try:
        prompt = await PromptGenerator.generate_from_questions(
            name=request.name,
            business_type=request.business_type,
            tone=request.tone,
            objectives=request.objectives,
        )

        estimated_tokens = PromptGenerator.estimate_tokens(prompt)

        return PromptGenerationResponse(
            prompt=prompt,
            estimated_tokens=estimated_tokens,
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao gerar prompt: {str(e)}"
        )
