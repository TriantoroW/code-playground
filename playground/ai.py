import os
import httpx


class AIAssistant:
    def __init__(self):
        self.base_url = "https://api.xiaomimimo.com/v1"
        self.api_key = os.getenv("MIMO_API_KEY", "demo-key")
        self.model = "mimo-v2.5-pro"
        self.client = httpx.AsyncClient(timeout=60.0)

    async def suggest(self, code: str, language: str, context: str = "") -> str:
        system = f"You are a coding assistant specializing in {language}. Provide concise, actionable suggestions. Return only the suggestion text, no markdown formatting."
        prompt = f"Code:\n```{language}\n{code}\n```\n{context}"
        return await self._query(system, prompt)

    async def explain(self, code: str, language: str) -> str:
        system = f"You are a coding teacher. Explain what this {language} code does in simple terms. Be concise — 2-3 sentences max."
        prompt = f"Explain this code:\n```{language}\n{code}\n```"
        return await self._query(system, prompt)

    async def fix(self, code: str, language: str, error: str) -> str:
        system = f"You are a debugging expert. Given code, an error message, return ONLY the fixed code — no explanation, no markdown fences."
        prompt = f"Code:\n```{language}\n{code}\n```\nError: {error}\n\nReturn the fixed code:"
        return await self._query(system, prompt)

    async def _query(self, system: str, prompt: str) -> str:
        try:
            resp = await self.client.post(
                f"{self.base_url}/chat/completions",
                json={
                    "model": self.model,
                    "messages": [
                        {"role": "system", "content": system},
                        {"role": "user", "content": prompt},
                    ],
                    "temperature": 0.3,
                    "max_tokens": 2048,
                },
                headers={"Authorization": f"Bearer {self.api_key}", "Content-Type": "application/json"},
            )
            resp.raise_for_status()
            return resp.json()["choices"][0]["message"]["content"]
        except Exception as e:
            return f"[AI Error: {str(e)}]"

    async def close(self):
        await self.client.aclose()
