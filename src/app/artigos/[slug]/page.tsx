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

function getArtigos(): Artigo[] {
  const filePath = path.join(process.cwd(), "data", "artigos.json");
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

export async function generateStaticParams() {
  const artigos = getArtigos();
  return artigos.map((artigo) => ({ slug: artigo.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const artigos = getArtigos();
  const artigo = artigos.find((a) => a.slug === slug);
  return {
    title: artigo ? artigo.titulo : "Artigo não encontrado",
    description: artigo ? artigo.descricao : "Conteúdo indisponível.",
  };
}

export default async function ArtigoPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const artigos = getArtigos();
  const artigo = artigos.find((a) => a.slug === slug);

  if (!artigo) {
    return (
      <main style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
        <h1>Artigo não encontrado.</h1>
      </main>
    );
  }

  return (
    <main style={{ padding: "40px", fontFamily: "Arial, sans-serif", lineHeight: 1.6 }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "10px" }}>{artigo.titulo}</h1>
      <p style={{ color: "#555", marginBottom: "20px" }}>
        <strong>{artigo.autor}</strong> — {artigo.data}
      </p>
      <article>{artigo.conteudo}</article>
    </main>
  );
}
