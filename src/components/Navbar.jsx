import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "15px", background: "#222", color: "#fff" }}>
      <Link to="/" style={{ marginRight: "10px", color: "#fff" }}>Home</Link>
      <Link to="/cadastro" style={{ color: "#fff" }}>Cadastro</Link>
    </nav>
  );
}
