import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { CampoTexto } from "../components/CampoTexto";
import {
    cpfValido,
    mascaraCpf,
    validarEmail,
    validarNome,
    validarSenhaForte,
} from "../utils/validacoes";
import { cadastrarMock } from "../services/mock";

type Campo = "nome" | "email" | "senha" | "cpf";

const vazio: Record<Campo, string> = {
    nome: "",
    email: "",
    senha: "",
    cpf: "",
};

const regras: Record<Campo, (v: string) => string> = {
    nome: validarNome,
    email: validarEmail,
    senha: validarSenhaForte,
    cpf: (v) => (cpfValido(v) ? "" : "CPF inválido"),
    };

    export default function Cadastro() {
    const [form, setForm] = useState(vazio);
    const [erros, setErros] = useState<Partial<Record<Campo, string>>>({});
    const [tocado, setTocado] = useState<Partial<Record<Campo, boolean>>>({});
    const [enviando, setEnviando] = useState(false);
    const [erroGeral, setErroGeral] = useState("");

    const navigate = useNavigate();

    const formValido = (Object.keys(regras) as Campo[]).every(
        (campo) => !regras[campo](form[campo])
    );

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const name = e.target.name as Campo;
        const value = name === "cpf" ? mascaraCpf(e.target.value) : e.target.value;

        setForm((f) => ({ ...f, [name]: value }));
        setErros((er) => ({ ...er, [name]: regras[name](value) }));
    }

    function marcar(campo: Campo) {
        setTocado((t) => ({ ...t, [campo]: true }));
        setErros((er) => ({ ...er, [campo]: regras[campo](form[campo]) }));
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErroGeral("");

        const novosErros: Partial<Record<Campo, string>> = {};
        (Object.keys(regras) as Campo[]).forEach((c) => {
        novosErros[c] = regras[c](form[c]);
        });

        setErros(novosErros);
        setTocado({ nome: true, email: true, senha: true, cpf: true });

        if (Object.values(novosErros).some(Boolean)) return;

        setEnviando(true);
        try {
        await cadastrarMock(form);
        navigate("/login", {
            state: { msg: "Cadastro realizado com sucesso! Faça seu login." },
        });
        } catch (err) {
        setErroGeral((err as Error).message);
        } finally {
        setEnviando(false);
        }
    }

    return (
        <main className="tela-auth">
        <div className="card-auth card-cadastro">
            <form className="form-box" onSubmit={handleSubmit} noValidate>
            <h1>Criar conta</h1>

            {erroGeral && <p className="alerta-erro">{erroGeral}</p>}

            <div className="grid-campos">
                <CampoTexto
                label="Nome completo"
                name="nome"
                placeholder="Ana Souza"
                value={form.nome}
                onChange={handleChange}
                onBlur={() => marcar("nome")}
                erro={tocado.nome ? erros.nome : undefined}
                />

                <CampoTexto
                label="E-mail"
                name="email"
                type="email"
                placeholder="ana@email.com"
                value={form.email}
                onChange={handleChange}
                onBlur={() => marcar("email")}
                erro={tocado.email ? erros.email : undefined}
                />

                <CampoTexto
                label="CPF"
                name="cpf"
                inputMode="numeric"
                placeholder="000.000.000-00"
                value={form.cpf}
                onChange={handleChange}
                onBlur={() => marcar("cpf")}
                erro={tocado.cpf ? erros.cpf : undefined}
                />

                <CampoTexto
                label="Senha"
                name="senha"
                type="password"
                placeholder="Mín. 8 caracteres, 1 maiúscula e 1 número"
                value={form.senha}
                onChange={handleChange}
                onBlur={() => marcar("senha")}
                erro={tocado.senha ? erros.senha : undefined}
                />
            </div>

            <button
                type="submit"
                className="btn-primario"
                disabled={!formValido || enviando}
            >
                {enviando ? "Cadastrando..." : "Cadastrar"}
            </button>

            <p className="link-rodape">
                Já tem conta? <Link to="/login">Entrar</Link>
            </p>
            </form>
        </div>
        </main>
    );
}