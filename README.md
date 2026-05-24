# Code Playground

A browser-based code playground with multi-language support, real-time execution, AI code assistance, and a VS Code-inspired interface — powered by Xiaomi MiMo.

## Features

- **Multi-Language Support** — Python, JavaScript, TypeScript, Go, Rust
- **Real-Time Execution** — Run code and see output instantly in the terminal panel
- **AI Code Assistant** — Get suggestions, explanations, and fixes from MiMo
- **File Explorer** — Manage multiple files in a project tree
- **Split Panels** — Resizable editor, terminal, and AI assistant panels
- **Syntax Highlighting** — Language-aware code coloring
- **Dark IDE Theme** — VS Code-inspired interface

## Architecture

```
┌──────────────────────────────────────────────┐
│  File Explorer │  Code Editor  │  AI Assist   │
│                │               │              │
│  📁 src/       │  def main():  │  💡 Suggest  │
│  📄 main.py    │    print(...) │  🔍 Explain  │
│  📄 utils.py   │               │  🐛 Fix      │
│                │               │              │
├────────────────┴───────────────┴──────────────┤
│              Terminal Output                   │
│  > python main.py                             │
│  Hello, World!                                │
│  [exit code: 0]                               │
└──────────────────────────────────────────────┘
```

## Quick Start

```bash
pip install -r requirements.txt
python -m playground          # Start API on :8000
cd demo && npm run dev        # Start UI on :3000
```

## Configuration

```env
MIMO_API_KEY=your_key
EXECUTION_TIMEOUT=30
MAX_OUTPUT_SIZE=10000
```

## Tech Stack

- **Backend**: Python 3.11, FastAPI, subprocess isolation
- **Frontend**: Next.js 14, CSS Grid layout, xterm.js-style terminal
- **AI**: MiMo V2.5 Pro for code assistance
- **Storage**: SQLite for project persistence

## License

MIT
