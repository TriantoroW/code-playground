"use client";
import { useState, useEffect, useRef, useCallback } from "react";

const LANGS = [
  { id: "python", name: "Python", ext: ".py", icon: "🐍", color: "#3572A5" },
  { id: "javascript", name: "JavaScript", ext: ".js", icon: "⚡", color: "#f7df1e" },
  { id: "typescript", name: "TypeScript", ext: ".ts", icon: "🔷", color: "#3178c6" },
  { id: "go", name: "Go", ext: ".go", icon: "🔵", color: "#00ADD8" },
  { id: "rust", name: "Rust", ext: ".rs", icon: "🦀", color: "#dea584" },
];

const SAMPLE_FILES: Record<string, { name: string; content: string; lang: string }[]> = {
  python: [
    { name: "main.py", lang: "python", content: `import json
from datetime import datetime

def fibonacci(n: int) -> list[int]:
    """Generate Fibonacci sequence up to n terms."""
    if n <= 0:
        return []
    if n == 1:
        return [0]
    seq = [0, 1]
    for i in range(2, n):
        seq.append(seq[-1] + seq[-2])
    return seq

def analyze_data(data: list[int]) -> dict:
    """Analyze a list of numbers."""
    return {
        "count": len(data),
        "sum": sum(data),
        "avg": sum(data) / len(data) if data else 0,
        "min": min(data) if data else None,
        "max": max(data) if data else None,
    }

if __name__ == "__main__":
    fib = fibonacci(15)
    print(f"Fibonacci(15): {fib}")
    
    stats = analyze_data(fib)
    print(f"\\nAnalysis:")
    for key, val in stats.items():
        print(f"  {key}: {val}")
    
    print(f"\\nGenerated at: {datetime.now().isoformat()}")
` },
    { name: "utils.py", lang: "python", content: `def bubble_sort(arr: list) -> list:
    """Simple bubble sort implementation."""
    n = len(arr)
    result = arr.copy()
    for i in range(n):
        for j in range(0, n-i-1):
            if result[j] > result[j+1]:
                result[j], result[j+1] = result[j+1], result[j]
    return result

def binary_search(arr: list, target: int) -> int:
    """Binary search returning index or -1."""
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
` },
  ],
  javascript: [
    { name: "main.js", lang: "javascript", content: `const http = require('http');

class TaskManager {
    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }

    addTask(title, priority = 'medium') {
        const task = { id: this.nextId++, title, priority, done: false, created: new Date() };
        this.tasks.push(task);
        return task;
    }

    completeTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) task.done = true;
        return task;
    }

    getStats() {
        const total = this.tasks.length;
        const done = this.tasks.filter(t => t.done).length;
        return { total, done, pending: total - done };
    }
}

const manager = new TaskManager();
manager.addTask('Build API', 'high');
manager.addTask('Write tests', 'medium');
manager.addTask('Deploy to production', 'high');
manager.completeTask(1);

console.log('Tasks:', JSON.stringify(manager.tasks, null, 2));
console.log('Stats:', manager.getStats());
` },
  ],
  typescript: [
    { name: "main.ts", lang: "typescript", content: `interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'user' | 'viewer';
}

class UserService {
    private users: User[] = [];
    private nextId = 1;

    create(name: string, email: string, role: User['role'] = 'user'): User {
        const user: User = { id: this.nextId++, name, email, role };
        this.users.push(user);
        return user;
    }

    findByRole(role: User['role']): User[] {
        return this.users.filter(u => u.role === role);
    }

    getStats() {
        return {
            total: this.users.length,
            admins: this.findByRole('admin').length,
            users: this.findByRole('user').length,
            viewers: this.findByRole('viewer').length,
        };
    }
}

const service = new UserService();
service.create('Alice', 'alice@example.com', 'admin');
service.create('Bob', 'bob@example.com', 'user');
service.create('Charlie', 'charlie@example.com', 'viewer');
service.create('Diana', 'diana@example.com', 'user');

console.log('All users:', service.findByRole('user'));
console.log('Stats:', service.getStats());
` },
  ],
  go: [
    { name: "main.go", lang: "go", content: `package main

import (
\t"fmt"
\t"strings"
)

type Stack struct {
\titems []string
}

func (s *Stack) Push(item string) {
\ts.items = append(s.items, item)
}

func (s *Stack) Pop() (string, bool) {
\tif len(s.items) == 0 {
\t\treturn "", false
\t}
\titem := s.items[len(s.items)-1]
\ts.items = s.items[:len(s.items)-1]
\treturn item, true
}

func (s *Stack) Size() int {
\treturn len(s.items)
}

func main() {
\tstack := &Stack{}
\tstack.Push("hello")
\tstack.Push("world")
\tstack.Push("go")

\tfmt.Printf("Stack size: %d\\n", stack.Size())

\tfor stack.Size() > 0 {
\t\titem, _ := stack.Pop()
\t\tfmt.Printf("Popped: %s\\n", strings.ToUpper(item))
\t}
}
` },
  ],
  rust: [
    { name: "main.rs", lang: "rust", content: `use std::collections::HashMap;

#[derive(Debug)]
struct Student {
    name: String,
    grades: Vec<f64>,
}

impl Student {
    fn new(name: &str) -> Self {
        Student {
            name: name.to_string(),
            grades: Vec::new(),
        }
    }

    fn add_grade(&mut self, grade: f64) {
        self.grades.push(grade);
    }

    fn average(&self) -> f64 {
        if self.grades.is_empty() {
            return 0.0;
        }
        self.grades.iter().sum::<f64>() / self.grades.len() as f64
    }
}

fn main() {
    let mut students: HashMap<String, Student> = HashMap::new();
    
    let mut alice = Student::new("Alice");
    alice.add_grade(95.0);
    alice.add_grade(87.0);
    alice.add_grade(92.0);
    students.insert("Alice".to_string(), alice);

    let mut bob = Student::new("Bob");
    bob.add_grade(78.0);
    bob.add_grade(85.0);
    bob.add_grade(90.0);
    students.insert("Bob".to_string(), bob);

    for (name, student) in &students {
        println!("{}: avg = {:.1}", name, student.average());
    }
}
` },
  ],
};

const AI_RESPONSES: Record<string, string[]> = {
  suggest: [
    "Consider adding input validation to handle edge cases like negative numbers or very large inputs that could cause overflow.",
    "You could optimize this by using a generator pattern instead of building the full list in memory — useful for large sequences.",
    "Good structure! Consider adding type hints for the return value and documenting the time complexity in the docstring.",
    "This could benefit from memoization to avoid redundant calculations in recursive scenarios.",
  ],
  explain: [
    "This code defines a data processing pipeline. It first generates a sequence of numbers, then performs statistical analysis on the results including count, sum, average, min, and max values.",
    "The code implements a common design pattern with a manager class that tracks items with status. It supports creating, updating, and querying items with different priorities.",
    "This implements a generic data structure with standard operations. The main function demonstrates usage by creating instances, performing operations, and printing results.",
  ],
  fix: [
    "Fixed: Added bounds checking before accessing array elements and handled the empty input case to prevent division by zero errors.",
    "Fixed: The issue was a missing return statement in the error handling branch. Added proper error propagation.",
    "Fixed: Changed the comparison operator from strict equality to loose equality and added null checks for optional parameters.",
  ],
};

function ri(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min; }

interface TerminalLine { type: "input" | "output" | "error" | "system" | "success"; text: string; }

export default function Playground() {
  const [lang, setLang] = useState("python");
  const [files, setFiles] = useState(SAMPLE_FILES.python);
  const [activeFile, setActiveFile] = useState(0);
  const [code, setCode] = useState(SAMPLE_FILES.python[0].content);
  const [terminal, setTerminal] = useState<TerminalLine[]>([{ type: "system", text: "Code Playground v1.0 — Ready" }]);
  const [isRunning, setIsRunning] = useState(false);
  const [aiPanel, setAiPanel] = useState(false);
  const [aiAction, setAiAction] = useState<"suggest" | "explain" | "fix">("suggest");
  const [aiResult, setAiResult] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [lineCount, setLineCount] = useState(0);
  const [cursorLine, setCursorLine] = useState(1);
  const [cursorCol, setCursorCol] = useState(1);
  const [showFileMenu, setShowFileMenu] = useState(false);
  const termEnd = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const scrollToTerm = useCallback(() => { termEnd.current?.scrollIntoView({ behavior: "smooth" }); }, []);
  useEffect(() => { scrollToTerm(); }, [terminal, scrollToTerm]);
  useEffect(() => { setLineCount(code.split("\n").length); }, [code]);

  const switchLang = (newLang: string) => {
    setLang(newLang);
    const f = SAMPLE_FILES[newLang];
    setFiles(f);
    setActiveFile(0);
    setCode(f[0].content);
    setTerminal((p) => [...p, { type: "system", text: `Switched to ${LANGS.find((l) => l.id === newLang)?.name}` }]);
  };

  const openFile = (idx: number) => {
    setActiveFile(idx);
    setCode(files[idx].content);
  };

  const simulateRun = async () => {
    setIsRunning(true);
    const fileName = files[activeFile].name;
    setTerminal((p) => [...p, { type: "input", text: `$ ${lang === "python" ? "python" : lang === "go" ? "go run" : lang === "rust" ? "rustc" : "node"} ${fileName}` }]);

    await new Promise((r) => setTimeout(r, 800 + Math.random() * 1200));

    const outputs: Record<string, string[]> = {
      python: ["Fibonacci(15): [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377]", "", "Analysis:", "  count: 15", "  sum: 986", "  avg: 65.73", "  min: 0", "  max: 377", "", "Generated at: 2026-05-24T20:30:00.000000"],
      javascript: ['Tasks: [', '  { "id": 1, "title": "Build API", "priority": "high", "done": true },', '  { "id": 2, "title": "Write tests", "priority": "medium", "done": false },', '  { "id": 3, "title": "Deploy to production", "priority": "high", "done": false }', "]", "Stats: { total: 3, done: 1, pending: 2 }"],
      typescript: ["All users: [{ id: 2, name: 'Bob', email: 'bob@example.com', role: 'user' }, { id: 4, name: 'Diana', email: 'diana@example.com', role: 'user' }]", "Stats: { total: 4, admins: 1, users: 2, viewers: 1 }"],
      go: ["Stack size: 3", "Popped: GO", "Popped: WORLD", "Popped: HELLO"],
      rust: ["Alice: avg = 91.3", "Bob: avg = 84.3"],
    };

    const output = outputs[lang] || ["Hello, World!"];
    output.forEach((line) => {
      setTerminal((p) => [...p, { type: "output", text: line }]);
    });

    await new Promise((r) => setTimeout(r, 200));
    setTerminal((p) => [...p, { type: "success", text: `[exit code: 0] — ${ri(50, 300)}ms` }]);
    setIsRunning(false);
  };

  const simulateAI = async () => {
    setAiLoading(true);
    setAiResult("");
    await new Promise((r) => setTimeout(r, 1000 + Math.random() * 2000));
    const responses = AI_RESPONSES[aiAction];
    setAiResult(responses[ri(0, responses.length - 1)]);
    setAiLoading(false);
  };

  const langInfo = LANGS.find((l) => l.id === lang)!;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: "#1e1e1e" }}>
      {/* Title Bar */}
      <div style={{ height: 36, background: "#323233", display: "flex", alignItems: "center", padding: "0 12px", gap: 12, borderBottom: "1px solid #1e1e1e", flexShrink: 0 }}>
        <span style={{ color: "#cccccc", fontSize: 12, fontWeight: 500 }}>⚡ Code Playground</span>
        <div style={{ flex: 1 }} />
        {/* Language Selector */}
        <div style={{ position: "relative" }}>
          <button onClick={() => setShowFileMenu(!showFileMenu)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "3px 10px", background: "#3c3c3c", border: "1px solid #555", borderRadius: 4, cursor: "pointer", color: "#ccc", fontSize: 12 }}>
            <span>{langInfo.icon}</span> {langInfo.name} <span style={{ fontSize: 9 }}>▼</span>
          </button>
          {showFileMenu && (
            <div style={{ position: "absolute", top: "100%", right: 0, marginTop: 4, background: "#252526", border: "1px solid #454545", borderRadius: 6, padding: 4, minWidth: 160, zIndex: 100 }}>
              {LANGS.map((l) => (
                <div key={l.id} onClick={() => { switchLang(l.id); setShowFileMenu(false); }}
                  style={{ padding: "6px 10px", cursor: "pointer", borderRadius: 4, background: lang === l.id ? "#094771" : "transparent", display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}
                  onMouseEnter={(e) => { if (lang !== l.id) e.currentTarget.style.background = "#2a2d2e"; }}
                  onMouseLeave={(e) => { if (lang !== l.id) e.currentTarget.style.background = "transparent"; }}>
                  <span>{l.icon}</span> {l.name}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tab Bar */}
      <div style={{ height: 36, background: "#252526", display: "flex", alignItems: "flex-end", borderBottom: "1px solid #1e1e1e", flexShrink: 0, overflow: "auto" }}>
        {files.map((f, i) => (
          <div key={i} onClick={() => openFile(i)}
            style={{ padding: "6px 16px", cursor: "pointer", fontSize: 12, color: activeFile === i ? "#ffffff" : "#969696", background: activeFile === i ? "#1e1e1e" : "transparent", borderRight: "1px solid #1e1e1e", display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", borderBottom: activeFile === i ? "1px solid #007acc" : "1px solid transparent" }}>
            <span style={{ color: langInfo.color }}>{langInfo.icon}</span> {f.name}
          </div>
        ))}
      </div>

      {/* Main Area */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* File Explorer */}
        <div style={{ width: 200, background: "#252526", borderRight: "1px solid #1e1e1e", display: "flex", flexDirection: "column", flexShrink: 0 }}>
          <div style={{ padding: "8px 12px", fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: 1, borderBottom: "1px solid #1e1e1e" }}>Explorer</div>
          <div style={{ padding: "4px 0", flex: 1, overflow: "auto" }}>
            <div style={{ padding: "4px 12px", fontSize: 12, color: "#ccc", display: "flex", alignItems: "center", gap: 6 }}>
              <span>📁</span> project/
            </div>
            {files.map((f, i) => (
              <div key={i} onClick={() => openFile(i)}
                style={{ padding: "3px 12px 3px 28px", cursor: "pointer", fontSize: 12, color: activeFile === i ? "#ffffff" : "#969696", background: activeFile === i ? "#094771" : "transparent", display: "flex", alignItems: "center", gap: 6 }}
                onMouseEnter={(e) => { if (activeFile !== i) e.currentTarget.style.background = "#2a2d2e"; }}
                onMouseLeave={(e) => { if (activeFile !== i) e.currentTarget.style.background = "transparent"; }}>
                <span style={{ color: langInfo.color, fontSize: 11 }}>{langInfo.icon}</span> {f.name}
              </div>
            ))}
          </div>
        </div>

        {/* Editor + Terminal */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          {/* Editor */}
          <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
            {/* Line Numbers */}
            <div style={{ width: 50, background: "#1e1e1e", borderRight: "1px solid #333", padding: "8px 0", textAlign: "right", overflow: "hidden", flexShrink: 0 }}>
              {Array.from({ length: Math.max(lineCount, 20) }, (_, i) => (
                <div key={i} style={{ height: 20, lineHeight: "20px", paddingRight: 12, fontSize: 12, color: cursorLine === i + 1 ? "#c6c6c6" : "#555" }}>{i + 1}</div>
              ))}
            </div>
            {/* Code Area */}
            <textarea
              ref={editorRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onClick={(e) => {
                const ta = e.currentTarget;
                const pos = ta.selectionStart;
                const lines = ta.value.substring(0, pos).split("\n");
                setCursorLine(lines.length);
                setCursorCol(lines[lines.length - 1].length + 1);
              }}
              onKeyUp={(e) => {
                const ta = e.currentTarget;
                const pos = ta.selectionStart;
                const lines = ta.value.substring(0, pos).split("\n");
                setCursorLine(lines.length);
                setCursorCol(lines[lines.length - 1].length + 1);
              }}
              spellCheck={false}
              style={{ flex: 1, background: "#1e1e1e", color: "#d4d4d4", border: "none", outline: "none", padding: "8px 16px", fontSize: 13, lineHeight: "20px", fontFamily: "'JetBrains Mono', 'Fira Code', monospace", resize: "none", tabSize: 4, whiteSpace: "pre", overflow: "auto" }}
            />
          </div>

          {/* Resize Handle */}
          <div style={{ height: 3, background: "#007acc", cursor: "ns-resize", flexShrink: 0 }} />

          {/* Terminal */}
          <div style={{ height: 220, background: "#1e1e1e", display: "flex", flexDirection: "column", flexShrink: 0 }}>
            {/* Terminal Header */}
            <div style={{ height: 32, background: "#252526", display: "flex", alignItems: "center", padding: "0 12px", gap: 12, borderBottom: "1px solid #1e1e1e" }}>
              <span style={{ fontSize: 11, color: "#cccccc", borderBottom: "1px solid #007acc", paddingBottom: 6 }}>Terminal</span>
              <span style={{ fontSize: 11, color: "#888", borderBottom: "1px solid transparent", paddingBottom: 6, cursor: "pointer" }}>Output</span>
              <span style={{ fontSize: 11, color: "#888", borderBottom: "1px solid transparent", paddingBottom: 6, cursor: "pointer" }}>Problems</span>
              <div style={{ flex: 1 }} />
              <button onClick={() => setTerminal([])} style={{ background: "none", border: "none", color: "#888", cursor: "pointer", fontSize: 14, padding: 2 }} title="Clear terminal">✕</button>
            </div>
            {/* Terminal Content */}
            <div style={{ flex: 1, overflow: "auto", padding: "8px 12px" }}>
              {terminal.map((line, i) => (
                <div key={i} style={{ height: 20, lineHeight: "20px", fontSize: 12, color: { input: "#569cd6", output: "#d4d4d4", error: "#f44747", success: "#6a9955", system: "#888" }[line.type] }}>
                  {line.text}
                </div>
              ))}
              {!isRunning && (
                <div style={{ display: "flex", alignItems: "center", height: 20 }}>
                  <span style={{ color: "#6a9955", fontSize: 12 }}>$ </span>
                  <span style={{ width: 7, height: 14, background: "#d4d4d4", display: "inline-block", animation: "blink 1s step-end infinite" }} />
                </div>
              )}
              {isRunning && (
                <div style={{ color: "#569cd6", fontSize: 12, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>⟳</span> Running...
                </div>
              )}
              <div ref={termEnd} />
            </div>
          </div>
        </div>

        {/* AI Panel */}
        {aiPanel && (
          <>
            <div style={{ width: 3, background: "#007acc", cursor: "ew-resize", flexShrink: 0 }} />
            <div style={{ width: 320, background: "#252526", borderLeft: "1px solid #1e1e1e", display: "flex", flexDirection: "column", flexShrink: 0 }}>
              <div style={{ height: 32, background: "#252526", display: "flex", alignItems: "center", padding: "0 12px", gap: 8, borderBottom: "1px solid #1e1e1e" }}>
                <span style={{ fontSize: 11, color: "#cccccc" }}>🤖 AI Assistant</span>
                <div style={{ flex: 1 }} />
                <button onClick={() => setAiPanel(false)} style={{ background: "none", border: "none", color: "#888", cursor: "pointer", fontSize: 14 }}>✕</button>
              </div>
              {/* Action Buttons */}
              <div style={{ display: "flex", gap: 4, padding: "8px 12px", borderBottom: "1px solid #1e1e1e" }}>
                {(["suggest", "explain", "fix"] as const).map((a) => (
                  <button key={a} onClick={() => setAiAction(a)}
                    style={{ flex: 1, padding: "6px 0", background: aiAction === a ? "#094771" : "#3c3c3c", border: aiAction === a ? "1px solid #007acc" : "1px solid #555", borderRadius: 4, cursor: "pointer", color: aiAction === a ? "#fff" : "#aaa", fontSize: 11, textTransform: "capitalize" }}>
                    {a === "suggest" ? "💡 Suggest" : a === "explain" ? "🔍 Explain" : "🐛 Fix"}
                  </button>
                ))}
              </div>
              {/* Result */}
              <div style={{ flex: 1, overflow: "auto", padding: 12 }}>
                {aiLoading ? (
                  <div style={{ color: "#888", fontSize: 12, textAlign: "center", padding: 20 }}>
                    <div style={{ animation: "spin 1s linear infinite", display: "inline-block", fontSize: 20, marginBottom: 8 }}>⟳</div>
                    <div>Analyzing with MiMo V2.5...</div>
                  </div>
                ) : aiResult ? (
                  <div style={{ fontSize: 12, lineHeight: 1.6, color: "#d4d4d4" }}>{aiResult}</div>
                ) : (
                  <div style={{ color: "#555", fontSize: 12, textAlign: "center", padding: 20 }}>Select an action and click Run AI</div>
                )}
              </div>
              {/* Run AI Button */}
              <div style={{ padding: 8, borderTop: "1px solid #1e1e1e" }}>
                <button onClick={simulateAI} disabled={aiLoading}
                  style={{ width: "100%", padding: "8px 0", background: aiLoading ? "#3c3c3c" : "#007acc", border: "none", borderRadius: 4, cursor: aiLoading ? "default" : "pointer", color: "#fff", fontSize: 12, fontWeight: 600 }}>
                  {aiLoading ? "Analyzing..." : "⚡ Run AI"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Status Bar */}
      <div style={{ height: 24, background: "#007acc", display: "flex", alignItems: "center", padding: "0 12px", fontSize: 11, color: "#fff", flexShrink: 0, gap: 16 }}>
        <span>⚡ Ready</span>
        <span>Ln {cursorLine}, Col {cursorCol}</span>
        <span>{langInfo.name}</span>
        <span>UTF-8</span>
        <div style={{ flex: 1 }} />
        <span>MiMo V2.5 Pro</span>
        <span onClick={() => setAiPanel(!aiPanel)} style={{ cursor: "pointer", textDecoration: "underline" }}>AI {aiPanel ? "ON" : "OFF"}</span>
      </div>

      {/* Floating Run Button */}
      <button onClick={simulateRun} disabled={isRunning}
        style={{ position: "fixed", bottom: 36, right: aiPanel ? 340 : 20, width: 48, height: 48, borderRadius: "50%", background: isRunning ? "#555" : "#007acc", border: "none", cursor: isRunning ? "default" : "pointer", color: "#fff", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 16px rgba(0,122,204,0.4)", transition: "all 0.2s", zIndex: 50 }}>
        {isRunning ? "⟳" : "▶"}
      </button>

      <style>{`
        @keyframes blink { 50% { opacity: 0; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #1e1e1e; }
        ::-webkit-scrollbar-thumb { background: #424242; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #555; }
      `}</style>
    </div>
  );
}
