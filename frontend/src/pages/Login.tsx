import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { CampoTexto } from "../components/CampoTexto";
import { validarEmail, validarSenha } from "../utils/validacoes";
import { login } from "../services/api";

type Erros = { email?: string; senha?: string };

export default function Login() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erros, setErros] = useState<Erros>({});
    const [tocado, setTocado] = useState({ email: false, senha: false });
    const [enviando, setEnviando] = useState(false);
    const [erroGeral, setErroGeral] = useState("");

    const navigate = useNavigate();
    const location = useLocation();
    const mensagemSucesso = (location.state as { msg?: string } | null)?.msg;

    const formValido = !validarEmail(email) && !validarSenha(senha);

    function handleEmail(e: ChangeEvent<HTMLInputElement>) {
        const v = e.target.value;
        setEmail(v);
        setErros((prev) => ({ ...prev, email: validarEmail(v) }));
    }

    function handleSenha(e: ChangeEvent<HTMLInputElement>) {
        const v = e.target.value;
        setSenha(v);
        setErros((prev) => ({ ...prev, senha: validarSenha(v) }));
    }

    function marcar(campo: "email" | "senha") {
        setTocado((t) => ({ ...t, [campo]: true }));
        setErros((e) => ({
        ...e,
        [campo]: campo === "email" ? validarEmail(email) : validarSenha(senha),
        }));
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErroGeral("");

        const novos = {
        email: validarEmail(email),
        senha: validarSenha(senha),
        };
        setErros(novos);
        setTocado({ email: true, senha: true });

        if (novos.email || novos.senha) return;

        setEnviando(true);
        try {
        const { token } = await login(email, senha);
        localStorage.setItem("token", token);
        navigate("/usuarios");
        } catch (err) {
        setErroGeral((err as Error).message);
        } finally {
        setEnviando(false);
        }
    }

    return (
        <main className="tela-auth">
        <div className="card-auth">
            <aside className="painel-marca">
            <div>
                <h2>Bem-vindo de volta.</h2>
                <p>Acesse o portal UniAcesso com seu e-mail e senha cadastrados.</p>
            </div>
            <strong>UniAcesso • UNIFACISA</strong>
            </aside>

            <form className="form-box" onSubmit={handleSubmit} noValidate>
            <h1>Entrar</h1>

            {mensagemSucesso && (
                <p className="alerta-sucesso">{mensagemSucesso}</p>
            )}
            {erroGeral && <p className="alerta-erro">{erroGeral}</p>}

            <CampoTexto
                label="E-mail"
                name="email"
                type="email"
                placeholder="ana@email.com"
                value={email}
                onChange={handleEmail}
                onBlur={() => marcar("email")}
                erro={tocado.email ? erros.email : undefined}
            />

            <CampoTexto
                label="Senha"
                name="senha"
                type="password"
                placeholder="••••••••"
                value={senha}
                onChange={handleSenha}
                onBlur={() => marcar("senha")}
                erro={tocado.senha ? erros.senha : undefined}
            />

            <button
                type="submit"
                className="btn-primario"
                disabled={!formValido || enviando}
            >
                {enviando ? "Entrando..." : "Entrar"}
            </button>

            <p className="link-rodape">
                Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
            </p>
            </form>
        </div>
        </main>
    );
}