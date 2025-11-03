import fs from "fs";
import path from "path";

type Artigo = {
  slug: string;
  titulo: string;
  autor: string;
  data: string;
  descricao: string;
  conteudo: string;
};

export default async function Home() {
  const filePath = path.join(process.cwd(), "data", "artigos.json");
  const data = fs.readFileSync(filePath, "utf-8");
  const artigos: Artigo[] = JSON.parse(data);

  return (
    <main style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>Blog do Dereck</h1>
      <div style={{ display: "grid", gap: "20px" }}>
        {artigos.map((artigo) => (
          <a
            key={artigo.slug}
            href={`/artigos/${artigo.slug}`}
            style={{
              textDecoration: "none",
              padding: "20px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              transition: "0.3s",
              color: "#000",
            }}
          >
            <h2 style={{ fontSize: "1.5rem" }}>{artigo.titulo}</h2>
            <p>
              <strong>{artigo.autor}</strong> — {artigo.data}
            </p>
            <p>{artigo.descricao}</p>
          </a>
        ))}
      </div>
    </main>
  );
}
