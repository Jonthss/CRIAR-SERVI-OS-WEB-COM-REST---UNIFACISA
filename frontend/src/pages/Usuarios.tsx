import { Link } from "react-router";

export default function Usuarios() {
    return (
        <main className="tela-auth">
        <div className="card-auth card-cadastro">
            <div className="form-box">
            <h1>Usuários cadastrados</h1>
            <p>Login realizado com sucesso! No Módulo 10 esta lista virá do MySQL.</p>
            <p className="link-rodape">
                <Link to="/login">Voltar para o login</Link>
            </p>
            </div>
        </div>
        </main>
    );
}