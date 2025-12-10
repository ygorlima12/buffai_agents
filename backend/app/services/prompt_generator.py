from openai import OpenAI
from app.config import get_settings

settings = get_settings()
client = OpenAI(api_key=settings.openai_api_key)


class PromptGenerator:
    """Serviço para gerar prompts otimizados para agentes de WhatsApp usando IA"""

    @staticmethod
    async def generate_from_questions(
        name: str,
        business_type: str,
        tone: str,
        objectives: str,
    ) -> str:
        """Gera um prompt otimizado baseado nas respostas do usuário"""

        system_prompt = """Você é um especialista em criar prompts para agentes de IA de atendimento ao cliente no WhatsApp.

Sua tarefa é criar um prompt profissional, claro e eficaz baseado nas informações fornecidas pelo usuário.

O prompt deve:
1. Definir claramente a personalidade e tom de voz do agente
2. Estabelecer o contexto do negócio
3. Listar os principais objetivos e capacidades
4. Incluir diretrizes de comportamento
5. Definir limitações quando apropriado
6. Ser conciso mas completo (máximo 500 palavras)

Retorne APENAS o prompt final, sem explicações adicionais."""

        user_prompt = f"""Crie um prompt para um agente de IA com as seguintes informações:

Nome do Agente: {name}
Tipo de Negócio: {business_type}
Tom de Voz: {tone}
Objetivos Principais: {objectives}

Gere um prompt completo e profissional."""

        try:
            response = client.chat.completions.create(
                model="gpt-4-turbo-preview",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
                temperature=0.7,
                max_tokens=1000,
            )

            generated_prompt = response.choices[0].message.content.strip()
            return generated_prompt

        except Exception as e:
            # Fallback: criar um prompt básico se a API falhar
            return f"""Você é o {name}, um assistente virtual de atendimento ao cliente.

Contexto: Você trabalha para uma empresa do setor de {business_type}.

Tom de Voz: {tone}

Seus principais objetivos são:
{objectives}

Diretrizes:
- Seja sempre cortês e profissional
- Responda de forma clara e objetiva
- Se não souber algo, seja honesto e ofereça alternativas
- Mantenha o foco no atendimento ao cliente
- Use uma linguagem adequada ao público brasileiro

Lembre-se: Você está atendendo via WhatsApp, então mantenha as mensagens concisas e diretas."""

    @staticmethod
    def estimate_tokens(prompt: str) -> int:
        """Estima o número de tokens em um prompt (aproximação simples)"""
        # Aproximação: ~4 caracteres por token em português
        return len(prompt) // 4
