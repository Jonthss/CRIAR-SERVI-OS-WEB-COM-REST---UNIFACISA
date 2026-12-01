import { Link } from "react-router";

export default function NaoEncontrada() {
    return (
        <main className="tela-auth">
        <div className="card-auth card-cadastro">
            <div className="form-box">
            <h1>404 — Página não encontrada</h1>
            <p>O endereço acessado não existe.</p>
            <p className="link-rodape">
                <Link to="/login">Ir para a tela de login</Link>
            </p>
            </div>
        </div>
        </main>
    );
}