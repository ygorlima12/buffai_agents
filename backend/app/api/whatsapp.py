from fastapi import APIRouter, HTTPException, Depends
from typing import List, Dict, Any
from pydantic import BaseModel
from app.services.supabase_client import SupabaseService
import httpx
from app.config import get_settings

router = APIRouter()
settings = get_settings()


class WhatsAppConnectionCreate(BaseModel):
    user_id: str
    agent_id: str
    phone_number: str


class WhatsAppConnection(BaseModel):
    id: str
    user_id: str
    agent_id: str
    phone_number: str
    qr_code: str | None
    is_connected: bool


def get_supabase():
    return SupabaseService.get_client()


@router.post("/connect", response_model=WhatsAppConnection)
async def create_connection(
    connection: WhatsAppConnectionCreate,
    supabase=Depends(get_supabase),
):
    """
    Cria uma nova conexão WhatsApp
    """
    try:
        # Criar conexão no Supabase
        result = supabase.table("whatsapp_connections").insert(
            connection.model_dump()
        ).execute()

        if not result.data:
            raise HTTPException(status_code=400, detail="Erro ao criar conexão")

        connection_data = result.data[0]

        # Gerar QR Code via API do WhatsApp (Evolution API ou similar)
        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(
                    f"{settings.whatsapp_api_url}/instance/connect",
                    json={"instanceName": connection_data["id"]},
                    headers={"apikey": settings.whatsapp_api_key},
                )

                if response.status_code == 200:
                    data = response.json()
                    qr_code = data.get("qrcode", {}).get("base64")

                    # Atualizar com QR Code
                    supabase.table("whatsapp_connections").update(
                        {"qr_code": qr_code}
                    ).eq("id", connection_data["id"]).execute()

                    connection_data["qr_code"] = qr_code

        except Exception as e:
            print(f"Erro ao gerar QR Code: {e}")

        return WhatsAppConnection(**connection_data)

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao criar conexão: {str(e)}"
        )


@router.get("/connections", response_model=List[WhatsAppConnection])
async def list_connections(
    user_id: str,
    supabase=Depends(get_supabase),
):
    """
    Lista todas as conexões WhatsApp de um usuário
    """
    try:
        result = supabase.table("whatsapp_connections").select("*").eq(
            "user_id", user_id
        ).execute()

        return [WhatsAppConnection(**conn) for conn in result.data]

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao listar conexões: {str(e)}"
        )


@router.get("/connections/{connection_id}", response_model=WhatsAppConnection)
async def get_connection(
    connection_id: str,
    supabase=Depends(get_supabase),
):
    """
    Obtém uma conexão específica
    """
    try:
        result = supabase.table("whatsapp_connections").select("*").eq(
            "id", connection_id
        ).execute()

        if not result.data:
            raise HTTPException(status_code=404, detail="Conexão não encontrada")

        return WhatsAppConnection(**result.data[0])

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao buscar conexão: {str(e)}"
        )


@router.delete("/connections/{connection_id}")
async def disconnect(
    connection_id: str,
    supabase=Depends(get_supabase),
):
    """
    Desconecta e remove uma conexão WhatsApp
    """
    try:
        # Buscar conexão
        conn = supabase.table("whatsapp_connections").select("*").eq(
            "id", connection_id
        ).execute()

        if not conn.data:
            raise HTTPException(status_code=404, detail="Conexão não encontrada")

        # Desconectar via API do WhatsApp
        try:
            async with httpx.AsyncClient() as client:
                await client.delete(
                    f"{settings.whatsapp_api_url}/instance/logout",
                    json={"instanceName": connection_id},
                    headers={"apikey": settings.whatsapp_api_key},
                )
        except Exception as e:
            print(f"Erro ao desconectar WhatsApp: {e}")

        # Deletar do Supabase
        supabase.table("whatsapp_connections").delete().eq(
            "id", connection_id
        ).execute()

        return {"message": "Conexão removida com sucesso"}

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao remover conexão: {str(e)}"
        )


@router.post("/webhook")
async def whatsapp_webhook(data: Dict[Any, Any]):
    """
    Webhook para receber mensagens do WhatsApp
    """
    # Processar mensagem recebida
    # Encaminhar para o n8n workflow apropriado
    print(f"Webhook received: {data}")
    return {"status": "received"}
