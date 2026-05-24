(()=>{var e={};e.id=931,e.ids=[931],e.modules={7849:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external")},2934:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external.js")},5403:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external")},4580:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external.js")},4749:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external")},5869:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},8528:(e,t,n)=>{"use strict";n.r(t),n.d(t,{GlobalError:()=>a.a,__next_app__:()=>u,originalPathname:()=>p,pages:()=>c,routeModule:()=>g,tree:()=>d}),n(908),n(1506),n(5866);var i=n(3191),r=n(8716),s=n(7922),a=n.n(s),o=n(5231),l={};for(let e in o)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(l[e]=()=>o[e]);n.d(t,l);let d=["",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(n.bind(n,908)),"/tmp/mimo-projects/code-playground/demo/app/page.tsx"]}]},{layout:[()=>Promise.resolve().then(n.bind(n,1506)),"/tmp/mimo-projects/code-playground/demo/app/layout.tsx"],"not-found":[()=>Promise.resolve().then(n.t.bind(n,5866,23)),"next/dist/client/components/not-found-error"]}],c=["/tmp/mimo-projects/code-playground/demo/app/page.tsx"],p="/page",u={require:n,loadChunk:()=>Promise.resolve()},g=new i.AppPageRouteModule({definition:{kind:r.x.APP_PAGE,page:"/page",pathname:"/",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:d}})},2654:(e,t,n)=>{Promise.resolve().then(n.bind(n,8743))},3901:(e,t,n)=>{Promise.resolve().then(n.t.bind(n,2994,23)),Promise.resolve().then(n.t.bind(n,6114,23)),Promise.resolve().then(n.t.bind(n,9727,23)),Promise.resolve().then(n.t.bind(n,9671,23)),Promise.resolve().then(n.t.bind(n,1868,23)),Promise.resolve().then(n.t.bind(n,4759,23))},5303:()=>{},8743:(e,t,n)=>{"use strict";n.r(t),n.d(t,{default:()=>d});var i=n(326),r=n(7577);let s=[{id:"python",name:"Python",ext:".py",icon:"\uD83D\uDC0D",color:"#3572A5"},{id:"javascript",name:"JavaScript",ext:".js",icon:"⚡",color:"#f7df1e"},{id:"typescript",name:"TypeScript",ext:".ts",icon:"\uD83D\uDD37",color:"#3178c6"},{id:"go",name:"Go",ext:".go",icon:"\uD83D\uDD35",color:"#00ADD8"},{id:"rust",name:"Rust",ext:".rs",icon:"\uD83E\uDD80",color:"#dea584"}],a={python:[{name:"main.py",lang:"python",content:`import json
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
`},{name:"utils.py",lang:"python",content:`def bubble_sort(arr: list) -> list:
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
`}],javascript:[{name:"main.js",lang:"javascript",content:`const http = require('http');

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
`}],typescript:[{name:"main.ts",lang:"typescript",content:`interface User {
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
`}],go:[{name:"main.go",lang:"go",content:`package main

import (
	"fmt"
	"strings"
)

type Stack struct {
	items []string
}

func (s *Stack) Push(item string) {
	s.items = append(s.items, item)
}

func (s *Stack) Pop() (string, bool) {
	if len(s.items) == 0 {
		return "", false
	}
	item := s.items[len(s.items)-1]
	s.items = s.items[:len(s.items)-1]
	return item, true
}

func (s *Stack) Size() int {
	return len(s.items)
}

func main() {
	stack := &Stack{}
	stack.Push("hello")
	stack.Push("world")
	stack.Push("go")

	fmt.Printf("Stack size: %d\\n", stack.Size())

	for stack.Size() > 0 {
		item, _ := stack.Pop()
		fmt.Printf("Popped: %s\\n", strings.ToUpper(item))
	}
}
`}],rust:[{name:"main.rs",lang:"rust",content:`use std::collections::HashMap;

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
`}]},o={suggest:["Consider adding input validation to handle edge cases like negative numbers or very large inputs that could cause overflow.","You could optimize this by using a generator pattern instead of building the full list in memory — useful for large sequences.","Good structure! Consider adding type hints for the return value and documenting the time complexity in the docstring.","This could benefit from memoization to avoid redundant calculations in recursive scenarios."],explain:["This code defines a data processing pipeline. It first generates a sequence of numbers, then performs statistical analysis on the results including count, sum, average, min, and max values.","The code implements a common design pattern with a manager class that tracks items with status. It supports creating, updating, and querying items with different priorities.","This implements a generic data structure with standard operations. The main function demonstrates usage by creating instances, performing operations, and printing results."],fix:["Fixed: Added bounds checking before accessing array elements and handled the empty input case to prevent division by zero errors.","Fixed: The issue was a missing return statement in the error handling branch. Added proper error propagation.","Fixed: Changed the comparison operator from strict equality to loose equality and added null checks for optional parameters."]};function l(e,t){return Math.floor(Math.random()*(t-e+1))+e}function d(){let[e,t]=(0,r.useState)("python"),[n,d]=(0,r.useState)(a.python),[c,p]=(0,r.useState)(0),[u,g]=(0,r.useState)(a.python[0].content),[m,h]=(0,r.useState)([{type:"system",text:"Code Playground v1.0 — Ready"}]),[x,f]=(0,r.useState)(!1),[y,b]=(0,r.useState)(!1),[v,k]=(0,r.useState)("suggest"),[j,S]=(0,r.useState)(""),[w,z]=(0,r.useState)(!1),[D,P]=(0,r.useState)(0),[_,T]=(0,r.useState)(1),[C,A]=(0,r.useState)(1),[B,I]=(0,r.useState)(!1),R=(0,r.useRef)(null),M=(0,r.useRef)(null);(0,r.useCallback)(()=>{R.current?.scrollIntoView({behavior:"smooth"})},[]);let q=e=>{t(e);let n=a[e];d(n),p(0),g(n[0].content),h(t=>[...t,{type:"system",text:`Switched to ${s.find(t=>t.id===e)?.name}`}])},F=e=>{p(e),g(n[e].content)},E=async()=>{f(!0);let t=n[c].name;h(n=>[...n,{type:"input",text:`$ ${"python"===e?"python":"go"===e?"go run":"rust"===e?"rustc":"node"} ${t}`}]),await new Promise(e=>setTimeout(e,800+1200*Math.random())),(({python:["Fibonacci(15): [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377]","","Analysis:","  count: 15","  sum: 986","  avg: 65.73","  min: 0","  max: 377","","Generated at: 2026-05-24T20:30:00.000000"],javascript:["Tasks: [",'  { "id": 1, "title": "Build API", "priority": "high", "done": true },','  { "id": 2, "title": "Write tests", "priority": "medium", "done": false },','  { "id": 3, "title": "Deploy to production", "priority": "high", "done": false }',"]","Stats: { total: 3, done: 1, pending: 2 }"],typescript:["All users: [{ id: 2, name: 'Bob', email: 'bob@example.com', role: 'user' }, { id: 4, name: 'Diana', email: 'diana@example.com', role: 'user' }]","Stats: { total: 4, admins: 1, users: 2, viewers: 1 }"],go:["Stack size: 3","Popped: GO","Popped: WORLD","Popped: HELLO"],rust:["Alice: avg = 91.3","Bob: avg = 84.3"]})[e]||["Hello, World!"]).forEach(e=>{h(t=>[...t,{type:"output",text:e}])}),await new Promise(e=>setTimeout(e,200)),h(e=>[...e,{type:"success",text:`[exit code: 0] — ${l(50,300)}ms`}]),f(!1)},U=async()=>{z(!0),S(""),await new Promise(e=>setTimeout(e,1e3+2e3*Math.random()));let e=o[v];S(e[l(0,e.length-1)]),z(!1)},G=s.find(t=>t.id===e);return(0,i.jsxs)("div",{style:{display:"flex",flexDirection:"column",height:"100vh",background:"#1e1e1e"},children:[(0,i.jsxs)("div",{style:{height:36,background:"#323233",display:"flex",alignItems:"center",padding:"0 12px",gap:12,borderBottom:"1px solid #1e1e1e",flexShrink:0},children:[i.jsx("span",{style:{color:"#cccccc",fontSize:12,fontWeight:500},children:"⚡ Code Playground"}),i.jsx("div",{style:{flex:1}}),(0,i.jsxs)("div",{style:{position:"relative"},children:[(0,i.jsxs)("button",{onClick:()=>I(!B),style:{display:"flex",alignItems:"center",gap:6,padding:"3px 10px",background:"#3c3c3c",border:"1px solid #555",borderRadius:4,cursor:"pointer",color:"#ccc",fontSize:12},children:[i.jsx("span",{children:G.icon})," ",G.name," ",i.jsx("span",{style:{fontSize:9},children:"▼"})]}),B&&i.jsx("div",{style:{position:"absolute",top:"100%",right:0,marginTop:4,background:"#252526",border:"1px solid #454545",borderRadius:6,padding:4,minWidth:160,zIndex:100},children:s.map(t=>(0,i.jsxs)("div",{onClick:()=>{q(t.id),I(!1)},style:{padding:"6px 10px",cursor:"pointer",borderRadius:4,background:e===t.id?"#094771":"transparent",display:"flex",alignItems:"center",gap:8,fontSize:12},onMouseEnter:n=>{e!==t.id&&(n.currentTarget.style.background="#2a2d2e")},onMouseLeave:n=>{e!==t.id&&(n.currentTarget.style.background="transparent")},children:[i.jsx("span",{children:t.icon})," ",t.name]},t.id))})]})]}),i.jsx("div",{style:{height:36,background:"#252526",display:"flex",alignItems:"flex-end",borderBottom:"1px solid #1e1e1e",flexShrink:0,overflow:"auto"},children:n.map((e,t)=>(0,i.jsxs)("div",{onClick:()=>F(t),style:{padding:"6px 16px",cursor:"pointer",fontSize:12,color:c===t?"#ffffff":"#969696",background:c===t?"#1e1e1e":"transparent",borderRight:"1px solid #1e1e1e",display:"flex",alignItems:"center",gap:6,whiteSpace:"nowrap",borderBottom:c===t?"1px solid #007acc":"1px solid transparent"},children:[i.jsx("span",{style:{color:G.color},children:G.icon})," ",e.name]},t))}),(0,i.jsxs)("div",{style:{flex:1,display:"flex",overflow:"hidden"},children:[(0,i.jsxs)("div",{style:{width:200,background:"#252526",borderRight:"1px solid #1e1e1e",display:"flex",flexDirection:"column",flexShrink:0},children:[i.jsx("div",{style:{padding:"8px 12px",fontSize:11,color:"#888",textTransform:"uppercase",letterSpacing:1,borderBottom:"1px solid #1e1e1e"},children:"Explorer"}),(0,i.jsxs)("div",{style:{padding:"4px 0",flex:1,overflow:"auto"},children:[(0,i.jsxs)("div",{style:{padding:"4px 12px",fontSize:12,color:"#ccc",display:"flex",alignItems:"center",gap:6},children:[i.jsx("span",{children:"\uD83D\uDCC1"})," project/"]}),n.map((e,t)=>(0,i.jsxs)("div",{onClick:()=>F(t),style:{padding:"3px 12px 3px 28px",cursor:"pointer",fontSize:12,color:c===t?"#ffffff":"#969696",background:c===t?"#094771":"transparent",display:"flex",alignItems:"center",gap:6},onMouseEnter:e=>{c!==t&&(e.currentTarget.style.background="#2a2d2e")},onMouseLeave:e=>{c!==t&&(e.currentTarget.style.background="transparent")},children:[i.jsx("span",{style:{color:G.color,fontSize:11},children:G.icon})," ",e.name]},t))]})]}),(0,i.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",minWidth:0},children:[(0,i.jsxs)("div",{style:{flex:1,display:"flex",overflow:"hidden"},children:[i.jsx("div",{style:{width:50,background:"#1e1e1e",borderRight:"1px solid #333",padding:"8px 0",textAlign:"right",overflow:"hidden",flexShrink:0},children:Array.from({length:Math.max(D,20)},(e,t)=>i.jsx("div",{style:{height:20,lineHeight:"20px",paddingRight:12,fontSize:12,color:_===t+1?"#c6c6c6":"#555"},children:t+1},t))}),i.jsx("textarea",{ref:M,value:u,onChange:e=>g(e.target.value),onClick:e=>{let t=e.currentTarget,n=t.selectionStart,i=t.value.substring(0,n).split("\n");T(i.length),A(i[i.length-1].length+1)},onKeyUp:e=>{let t=e.currentTarget,n=t.selectionStart,i=t.value.substring(0,n).split("\n");T(i.length),A(i[i.length-1].length+1)},spellCheck:!1,style:{flex:1,background:"#1e1e1e",color:"#d4d4d4",border:"none",outline:"none",padding:"8px 16px",fontSize:13,lineHeight:"20px",fontFamily:"'JetBrains Mono', 'Fira Code', monospace",resize:"none",tabSize:4,whiteSpace:"pre",overflow:"auto"}})]}),i.jsx("div",{style:{height:3,background:"#007acc",cursor:"ns-resize",flexShrink:0}}),(0,i.jsxs)("div",{style:{height:220,background:"#1e1e1e",display:"flex",flexDirection:"column",flexShrink:0},children:[(0,i.jsxs)("div",{style:{height:32,background:"#252526",display:"flex",alignItems:"center",padding:"0 12px",gap:12,borderBottom:"1px solid #1e1e1e"},children:[i.jsx("span",{style:{fontSize:11,color:"#cccccc",borderBottom:"1px solid #007acc",paddingBottom:6},children:"Terminal"}),i.jsx("span",{style:{fontSize:11,color:"#888",borderBottom:"1px solid transparent",paddingBottom:6,cursor:"pointer"},children:"Output"}),i.jsx("span",{style:{fontSize:11,color:"#888",borderBottom:"1px solid transparent",paddingBottom:6,cursor:"pointer"},children:"Problems"}),i.jsx("div",{style:{flex:1}}),i.jsx("button",{onClick:()=>h([]),style:{background:"none",border:"none",color:"#888",cursor:"pointer",fontSize:14,padding:2},title:"Clear terminal",children:"✕"})]}),(0,i.jsxs)("div",{style:{flex:1,overflow:"auto",padding:"8px 12px"},children:[m.map((e,t)=>i.jsx("div",{style:{height:20,lineHeight:"20px",fontSize:12,color:{input:"#569cd6",output:"#d4d4d4",error:"#f44747",success:"#6a9955",system:"#888"}[e.type]},children:e.text},t)),!x&&(0,i.jsxs)("div",{style:{display:"flex",alignItems:"center",height:20},children:[i.jsx("span",{style:{color:"#6a9955",fontSize:12},children:"$ "}),i.jsx("span",{style:{width:7,height:14,background:"#d4d4d4",display:"inline-block",animation:"blink 1s step-end infinite"}})]}),x&&(0,i.jsxs)("div",{style:{color:"#569cd6",fontSize:12,display:"flex",alignItems:"center",gap:8},children:[i.jsx("span",{style:{animation:"spin 1s linear infinite",display:"inline-block"},children:"⟳"})," Running..."]}),i.jsx("div",{ref:R})]})]})]}),y&&(0,i.jsxs)(i.Fragment,{children:[i.jsx("div",{style:{width:3,background:"#007acc",cursor:"ew-resize",flexShrink:0}}),(0,i.jsxs)("div",{style:{width:320,background:"#252526",borderLeft:"1px solid #1e1e1e",display:"flex",flexDirection:"column",flexShrink:0},children:[(0,i.jsxs)("div",{style:{height:32,background:"#252526",display:"flex",alignItems:"center",padding:"0 12px",gap:8,borderBottom:"1px solid #1e1e1e"},children:[i.jsx("span",{style:{fontSize:11,color:"#cccccc"},children:"\uD83E\uDD16 AI Assistant"}),i.jsx("div",{style:{flex:1}}),i.jsx("button",{onClick:()=>b(!1),style:{background:"none",border:"none",color:"#888",cursor:"pointer",fontSize:14},children:"✕"})]}),i.jsx("div",{style:{display:"flex",gap:4,padding:"8px 12px",borderBottom:"1px solid #1e1e1e"},children:["suggest","explain","fix"].map(e=>i.jsx("button",{onClick:()=>k(e),style:{flex:1,padding:"6px 0",background:v===e?"#094771":"#3c3c3c",border:v===e?"1px solid #007acc":"1px solid #555",borderRadius:4,cursor:"pointer",color:v===e?"#fff":"#aaa",fontSize:11,textTransform:"capitalize"},children:"suggest"===e?"\uD83D\uDCA1 Suggest":"explain"===e?"\uD83D\uDD0D Explain":"\uD83D\uDC1B Fix"},e))}),i.jsx("div",{style:{flex:1,overflow:"auto",padding:12},children:w?(0,i.jsxs)("div",{style:{color:"#888",fontSize:12,textAlign:"center",padding:20},children:[i.jsx("div",{style:{animation:"spin 1s linear infinite",display:"inline-block",fontSize:20,marginBottom:8},children:"⟳"}),i.jsx("div",{children:"Analyzing with MiMo V2.5..."})]}):j?i.jsx("div",{style:{fontSize:12,lineHeight:1.6,color:"#d4d4d4"},children:j}):i.jsx("div",{style:{color:"#555",fontSize:12,textAlign:"center",padding:20},children:"Select an action and click Run AI"})}),i.jsx("div",{style:{padding:8,borderTop:"1px solid #1e1e1e"},children:i.jsx("button",{onClick:U,disabled:w,style:{width:"100%",padding:"8px 0",background:w?"#3c3c3c":"#007acc",border:"none",borderRadius:4,cursor:w?"default":"pointer",color:"#fff",fontSize:12,fontWeight:600},children:w?"Analyzing...":"⚡ Run AI"})})]})]})]}),(0,i.jsxs)("div",{style:{height:24,background:"#007acc",display:"flex",alignItems:"center",padding:"0 12px",fontSize:11,color:"#fff",flexShrink:0,gap:16},children:[i.jsx("span",{children:"⚡ Ready"}),(0,i.jsxs)("span",{children:["Ln ",_,", Col ",C]}),i.jsx("span",{children:G.name}),i.jsx("span",{children:"UTF-8"}),i.jsx("div",{style:{flex:1}}),i.jsx("span",{children:"MiMo V2.5 Pro"}),(0,i.jsxs)("span",{onClick:()=>b(!y),style:{cursor:"pointer",textDecoration:"underline"},children:["AI ",y?"ON":"OFF"]})]}),i.jsx("button",{onClick:E,disabled:x,style:{position:"fixed",bottom:36,right:y?340:20,width:48,height:48,borderRadius:"50%",background:x?"#555":"#007acc",border:"none",cursor:x?"default":"pointer",color:"#fff",fontSize:20,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 16px rgba(0,122,204,0.4)",transition:"all 0.2s",zIndex:50},children:x?"⟳":"▶"}),i.jsx("style",{children:`
        @keyframes blink { 50% { opacity: 0; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #1e1e1e; }
        ::-webkit-scrollbar-thumb { background: #424242; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #555; }
      `})]})}},1506:(e,t,n)=>{"use strict";n.r(t),n.d(t,{default:()=>s,metadata:()=>r});var i=n(9510);let r={title:"Code Playground",description:"Browser-based code playground with AI assist"};function s({children:e}){return i.jsx("html",{lang:"en",children:i.jsx("body",{style:{margin:0,fontFamily:"'JetBrains Mono', 'Fira Code', monospace",background:"#1e1e1e",color:"#d4d4d4",height:"100vh",overflow:"hidden",fontSize:13},children:e})})}},908:(e,t,n)=>{"use strict";n.r(t),n.d(t,{$$typeof:()=>a,__esModule:()=>s,default:()=>o});var i=n(8570);let r=(0,i.createProxy)(String.raw`/tmp/mimo-projects/code-playground/demo/app/page.tsx`),{__esModule:s,$$typeof:a}=r;r.default;let o=(0,i.createProxy)(String.raw`/tmp/mimo-projects/code-playground/demo/app/page.tsx#default`)}};var t=require("../webpack-runtime.js");t.C(e);var n=e=>t(t.s=e),i=t.X(0,[819],()=>n(8528));module.exports=i})();