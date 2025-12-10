from fastapi import APIRouter, HTTPException, Depends
from typing import List
from app.models.agent import Agent, AgentCreate, AgentUpdate
from app.services.supabase_client import SupabaseService
from app.services.n8n_service import N8NService

router = APIRouter()


def get_supabase():
    return SupabaseService.get_client()


def get_n8n():
    return N8NService()


@router.post("/", response_model=Agent)
async def create_agent(
    agent: AgentCreate,
    supabase=Depends(get_supabase),
    n8n=Depends(get_n8n),
):
    """
    Cria um novo agente de IA
    """
    try:
        # Criar agente no Supabase
        result = supabase.table("ai_agents").insert(agent.model_dump()).execute()

        if not result.data:
            raise HTTPException(status_code=400, detail="Erro ao criar agente")

        agent_data = result.data[0]

        # Criar workflow no n8n
        try:
            workflow = await n8n.create_agent_workflow(agent_data)

            # Atualizar agente com ID do workflow
            supabase.table("ai_agents").update(
                {"n8n_workflow_id": workflow["id"]}
            ).eq("id", agent_data["id"]).execute()

        except Exception as e:
            print(f"Erro ao criar workflow n8n: {e}")
            # Continuar mesmo se falhar a criação do workflow

        return Agent(**agent_data)

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao criar agente: {str(e)}"
        )


@router.get("/", response_model=List[Agent])
async def list_agents(
    user_id: str,
    supabase=Depends(get_supabase),
):
    """
    Lista todos os agentes de um usuário
    """
    try:
        result = supabase.table("ai_agents").select("*").eq("user_id", user_id).execute()
        return [Agent(**agent) for agent in result.data]

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao listar agentes: {str(e)}"
        )


@router.get("/{agent_id}", response_model=Agent)
async def get_agent(
    agent_id: str,
    supabase=Depends(get_supabase),
):
    """
    Obtém um agente específico
    """
    try:
        result = supabase.table("ai_agents").select("*").eq("id", agent_id).execute()

        if not result.data:
            raise HTTPException(status_code=404, detail="Agente não encontrado")

        return Agent(**result.data[0])

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao buscar agente: {str(e)}"
        )


@router.patch("/{agent_id}", response_model=Agent)
async def update_agent(
    agent_id: str,
    agent_update: AgentUpdate,
    supabase=Depends(get_supabase),
):
    """
    Atualiza um agente existente
    """
    try:
        update_data = agent_update.model_dump(exclude_unset=True)

        if not update_data:
            raise HTTPException(status_code=400, detail="Nenhum dado para atualizar")

        result = supabase.table("ai_agents").update(update_data).eq("id", agent_id).execute()

        if not result.data:
            raise HTTPException(status_code=404, detail="Agente não encontrado")

        return Agent(**result.data[0])

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao atualizar agente: {str(e)}"
        )


@router.delete("/{agent_id}")
async def delete_agent(
    agent_id: str,
    supabase=Depends(get_supabase),
    n8n=Depends(get_n8n),
):
    """
    Deleta um agente
    """
    try:
        # Buscar agente para pegar workflow_id
        agent = supabase.table("ai_agents").select("*").eq("id", agent_id).execute()

        if not agent.data:
            raise HTTPException(status_code=404, detail="Agente não encontrado")

        agent_data = agent.data[0]

        # Deletar workflow no n8n se existir
        if agent_data.get("n8n_workflow_id"):
            try:
                await n8n.delete_workflow(agent_data["n8n_workflow_id"])
            except Exception as e:
                print(f"Erro ao deletar workflow n8n: {e}")

        # Deletar agente do Supabase
        supabase.table("ai_agents").delete().eq("id", agent_id).execute()

        return {"message": "Agente deletado com sucesso"}

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao deletar agente: {str(e)}"
        )


@router.post("/{agent_id}/toggle")
async def toggle_agent(
    agent_id: str,
    supabase=Depends(get_supabase),
    n8n=Depends(get_n8n),
):
    """
    Ativa/desativa um agente
    """
    try:
        # Buscar agente
        agent = supabase.table("ai_agents").select("*").eq("id", agent_id).execute()

        if not agent.data:
            raise HTTPException(status_code=404, detail="Agente não encontrado")

        agent_data = agent.data[0]
        new_status = not agent_data["is_active"]

        # Atualizar status no Supabase
        result = supabase.table("ai_agents").update(
            {"is_active": new_status}
        ).eq("id", agent_id).execute()

        # Atualizar workflow no n8n
        if agent_data.get("n8n_workflow_id"):
            try:
                if new_status:
                    await n8n.activate_workflow(agent_data["n8n_workflow_id"])
                else:
                    await n8n.deactivate_workflow(agent_data["n8n_workflow_id"])
            except Exception as e:
                print(f"Erro ao atualizar workflow n8n: {e}")

        return Agent(**result.data[0])

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao alternar status do agente: {str(e)}"
        )
