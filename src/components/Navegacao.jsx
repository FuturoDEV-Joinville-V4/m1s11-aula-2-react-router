import { Link } from "react-router"
const navStyle = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
  padding: "10px",
  backgroundColor: "#f5f5f5",
  borderBottom: "1px solid #ddd"
};

const linkStyle = {
  textDecoration: "none",
  color: "#333",
  fontWeight: "bold",
  fontSize: "16px"
};

export function Navegacao() {

  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>Home</Link>
      <Link to="/sobre" style={linkStyle}>Sobre</Link>
      <Link to="/blog" style={linkStyle}>Blog</Link>
      <Link to="/contato" style={linkStyle}>Contato</Link>
    </nav>
  );
};

