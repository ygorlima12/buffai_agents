from supabase import create_client, Client
from app.config import get_settings

settings = get_settings()


class SupabaseService:
    _instance: Client = None

    @classmethod
    def get_client(cls) -> Client:
        if cls._instance is None:
            cls._instance = create_client(
                settings.supabase_url,
                settings.supabase_key,
            )
        return cls._instance

    @classmethod
    def get_admin_client(cls) -> Client:
        """Cliente com permissões de serviço (admin)"""
        return create_client(
            settings.supabase_url,
            settings.supabase_service_key,
        )
