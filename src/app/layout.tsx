import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Blog do Dereck",
  description: "Artigos sobre tecnologia, desenvolvimento e boas práticas com Next.js",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body
        style={{
          backgroundColor: "#f9fafb",
          margin: 0,
          color: "#111827",
          fontFamily: "Inter, Arial, sans-serif",
        }}
      >
        <header
          style={{
            backgroundColor: "#1e3a8a",
            color: "white",
            padding: "20px 40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1 style={{ fontSize: "1.8rem", margin: 0 }}>Blog do Dereck</h1>
          <a
            href="/"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "1rem",
            }}
          >
            Início
          </a>
        </header>

        <main style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px" }}>
          {children}
        </main>

        <footer
          style={{
            backgroundColor: "#1e3a8a",
            color: "white",
            textAlign: "center",
            padding: "15px 0",
            marginTop: "60px",
            fontSize: "0.9rem",
          }}
        >
          © {new Date().getFullYear()} Blog do Dereck — Todos os direitos reservados.
        </footer>
      </body>
    </html>
  );
}
