import { Link } from "react-router";

const articleStyle = {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "16px",
    maxWidth: "400px",
    margin: "20px auto",
    backgroundColor: "#fafafa"
  };

const titleStyle = {
fontSize: "20px",
fontWeight: "bold",
marginBottom: "10px",
color: "#222"
};

const textStyle = {
fontSize: "14px",
lineHeight: "1.5",
marginBottom: "12px",
color: "#555"
};

const buttonStyle = {
display: "inline-block",
padding: "8px 12px",
backgroundColor: "#1e40af",
color: "#fff",
textDecoration: "none",
borderRadius: "4px",
fontSize: "14px"
};

export function BlogPage() {
    return (
        <>
            <div style={{ height: '100vh', width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <h1>PAGINA BLOG</h1>
                <article style={articleStyle}>
                    <h2 style={titleStyle}>Exemplo de Artigo</h2>
                    <p style={textStyle}>
                        Este é um exemplo básico de artigo em React com estilização inline.
                        Clique no botão abaixo para ver mais detalhes.
                    </p>
                    <Link to="/blog/slug-de-exemplo" style={buttonStyle}>
                        Ler mais
                    </Link>
                </article>
            </div>
        </>
    )
}