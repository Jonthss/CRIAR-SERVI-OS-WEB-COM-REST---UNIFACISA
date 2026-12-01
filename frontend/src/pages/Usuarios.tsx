import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { listarUsuarios, type Usuario } from "../services/api";

export default function Usuarios() {
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const controle = new AbortController();

        listarUsuarios(controle.signal)
        .then(setUsuarios)
        .catch((e) => {
            if (e.name !== "AbortError") setErro(e.message);
        })
        .finally(() => {
            if (!controle.signal.aborted) setCarregando(false);
        });

        return () => controle.abort();
    }, []);

    function handleSair() {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
    }

    return (
        <main className="tela-auth">
        <div className="card-auth card-cadastro">
            <div className="form-box">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h1>Usuários cadastrados</h1>
                <button type="button" className="btn-primario" onClick={handleSair}>
                Sair
                </button>
            </div>

            {carregando && <p>Carregando...</p>}
            {erro && <p className="msg-erro">{erro}</p>}

            {!carregando && !erro && (
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                {usuarios.map((u) => (
                    <li
                    key={u.id}
                    style={{
                        padding: "14px",
                        border: "1px solid #c9d5ec",
                        borderRadius: "8px",
                        background: "#f8fafc",
                    }}
                    >
                    <strong>{u.nome}</strong> — {u.email}
                    <div style={{ fontSize: "0.85rem", color: "#475467", marginTop: "4px" }}>
                        ID: {u.id} • CPF: {u.cpf}
                    </div>
                    </li>
                ))}
                </ul>
            )}
            </div>
        </div>
        </main>
    );
}