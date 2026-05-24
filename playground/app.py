import asyncio
import tempfile
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from .ai import AIAssistant
from .store import ProjectStore


class RunRequest(BaseModel):
    code: str
    language: str = "python"
    filename: str = "main.py"


class AIRequest(BaseModel):
    code: str
    language: str = "python"
    action: str = "suggest"  # suggest, explain, fix
    error: str = ""


def create_app() -> FastAPI:
    app = FastAPI(title="Code Playground", version="1.0.0")
    app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
    ai = AIAssistant()
    store = ProjectStore()

    LANG_COMMANDS = {
        "python": "python3 {file}",
        "javascript": "node {file}",
        "typescript": "npx ts-node {file}",
        "go": "go run {file}",
        "rust": "rustc {file} -o /tmp/out && /tmp/out",
    }

    @app.post("/api/run")
    async def run_code(req: RunRequest):
        timeout = int(os.getenv("EXECUTION_TIMEOUT", "30"))
        cmd_template = LANG_COMMANDS.get(req.language, "python3 {file}")
        try:
            with tempfile.NamedTemporaryFile(mode="w", suffix=f"_{req.filename}", delete=False) as f:
                f.write(req.code)
                tmp_path = f.name
            cmd = cmd_template.format(file=tmp_path)
            proc = await asyncio.create_subprocess_shell(
                cmd, stdout=asyncio.subprocess.PIPE, stderr=asyncio.subprocess.PIPE,
            )
            try:
                stdout, stderr = await asyncio.wait_for(proc.communicate(), timeout=timeout)
            except asyncio.TimeoutError:
                proc.kill()
                return {"output": f"Execution timed out after {timeout}s", "exit_code": -1}
            output = stdout.decode() + stderr.decode()
            max_size = int(os.getenv("MAX_OUTPUT_SIZE", "10000"))
            if len(output) > max_size:
                output = output[:max_size] + "\n... (output truncated)"
            store.save_run("default", req.filename, req.language, req.code, output, proc.returncode)
            return {"output": output, "exit_code": proc.returncode}
        except Exception as e:
            return {"output": str(e), "exit_code": -1}
        finally:
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)

    @app.post("/api/ai")
    async def ai_assist(req: AIRequest):
        if req.action == "explain":
            result = await ai.explain(req.code, req.language)
        elif req.action == "fix" and req.error:
            result = await ai.fix(req.code, req.language, req.error)
        else:
            result = await ai.suggest(req.code, req.language)
        return {"result": result}

    @app.get("/api/stats")
    def stats():
        return store.get_stats()

    @app.get("/api/languages")
    def languages():
        return list(LANG_COMMANDS.keys())

    return app
