export const metadata = { title: "Code Playground", description: "Browser-based code playground with AI assist" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "'JetBrains Mono', 'Fira Code', monospace", background: "#1e1e1e", color: "#d4d4d4", height: "100vh", overflow: "hidden", fontSize: 13 }}>
        {children}
      </body>
    </html>
  );
}
