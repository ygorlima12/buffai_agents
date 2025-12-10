from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class AgentBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    description: str = Field(..., max_length=500)
    prompt: str = Field(..., min_length=10)
    is_active: bool = True


class AgentCreate(AgentBase):
    user_id: str


class AgentUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    prompt: Optional[str] = None
    is_active: Optional[bool] = None


class Agent(AgentBase):
    id: str
    user_id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class PromptGenerationRequest(BaseModel):
    name: str
    business_type: str
    tone: str
    objectives: str


class PromptGenerationResponse(BaseModel):
    prompt: str
    estimated_tokens: int
