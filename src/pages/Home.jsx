import { useEffect, useState } from "react";
import UserCard from "../components/UserCard";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(() => setErro("Erro ao carregar usuários 😢"));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Lista de Usuários</h2>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {users.map(u => (
        <UserCard key={u.id} name={u.name} email={u.email} />
      ))}
    </div>
  );
}
