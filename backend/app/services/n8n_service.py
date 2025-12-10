import httpx
from app.config import get_settings
from typing import Dict, Any

settings = get_settings()


class N8NService:
    """Serviço para integração com n8n"""

    def __init__(self):
        self.base_url = settings.n8n_url
        self.api_key = settings.n8n_api_key

    async def create_agent_workflow(self, agent_data: Dict[str, Any]) -> Dict[str, Any]:
        """Cria um workflow no n8n para o agente"""

        workflow_template = {
            "name": f"BuffAI - {agent_data['name']}",
            "nodes": [
                {
                    "parameters": {},
                    "name": "Webhook",
                    "type": "n8n-nodes-base.webhook",
                    "typeVersion": 1,
                    "position": [250, 300],
                    "webhookId": agent_data["id"],
                },
                {
                    "parameters": {
                        "prompt": agent_data["prompt"],
                        "model": "gpt-4-turbo-preview",
                    },
                    "name": "OpenAI",
                    "type": "n8n-nodes-base.openAi",
                    "typeVersion": 1,
                    "position": [450, 300],
                },
                {
                    "parameters": {},
                    "name": "WhatsApp Send",
                    "type": "n8n-nodes-base.whatsapp",
                    "typeVersion": 1,
                    "position": [650, 300],
                },
            ],
            "connections": {
                "Webhook": {
                    "main": [[{"node": "OpenAI", "type": "main", "index": 0}]]
                },
                "OpenAI": {
                    "main": [[{"node": "WhatsApp Send", "type": "main", "index": 0}]]
                },
            },
            "active": agent_data.get("is_active", True),
            "settings": {},
            "tags": ["buffai", "agent"],
        }

        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{self.base_url}/api/v1/workflows",
                json=workflow_template,
                headers={"X-N8N-API-KEY": self.api_key},
            )
            response.raise_for_status()
            return response.json()

    async def activate_workflow(self, workflow_id: str) -> Dict[str, Any]:
        """Ativa um workflow no n8n"""
        async with httpx.AsyncClient() as client:
            response = await client.patch(
                f"{self.base_url}/api/v1/workflows/{workflow_id}",
                json={"active": True},
                headers={"X-N8N-API-KEY": self.api_key},
            )
            response.raise_for_status()
            return response.json()

    async def deactivate_workflow(self, workflow_id: str) -> Dict[str, Any]:
        """Desativa um workflow no n8n"""
        async with httpx.AsyncClient() as client:
            response = await client.patch(
                f"{self.base_url}/api/v1/workflows/{workflow_id}",
                json={"active": False},
                headers={"X-N8N-API-KEY": self.api_key},
            )
            response.raise_for_status()
            return response.json()

    async def delete_workflow(self, workflow_id: str) -> None:
        """Deleta um workflow no n8n"""
        async with httpx.AsyncClient() as client:
            response = await client.delete(
                f"{self.base_url}/api/v1/workflows/{workflow_id}",
                headers={"X-N8N-API-KEY": self.api_key},
            )
            response.raise_for_status()
