const API = import.meta.env.VITE_API_URL;

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    cpf: string;
    criadoEm: string;
}

export interface NovoUsuario {
    nome: string;
    email: string;
    senha: string;
    cpf: string;
}

async function requisitar(url: string, init?: RequestInit): Promise<Response> {
    try {
        return await fetch(url, init);
    } catch (err) {
        if ((err as Error).name === "AbortError") throw err;
        throw new Error("Não foi possível conectar ao servidor.");
    }
}

export async function login(email: string, senha: string) {
    const res = await requisitar(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
        signal: AbortSignal.timeout(8000),
    });

    const dados = await res.json();
    if (!res.ok) throw new Error(dados.erro ?? "Erro ao entrar");
    return dados as { token: string };
}

export async function cadastrar(usuario: NovoUsuario) {
    const res = await requisitar(`${API}/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario),
        signal: AbortSignal.timeout(8000),
    });

    const dados = await res.json();
    if (!res.ok) throw new Error(dados.erro ?? "Erro ao cadastrar");
    return dados as Usuario;
}

export async function listarUsuarios(signal?: AbortSignal) {
    const token = localStorage.getItem("token");

    const res = await requisitar(`${API}/usuarios`, {
        headers: {
        Authorization: `Bearer ${token}`,
        },
        signal,
    });

    if (res.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/login";
        throw new Error("Sessão expirada");
    }

    const dados = await res.json();
    if (!res.ok) throw new Error(dados.erro ?? "Erro ao carregar usuários");
    return dados as Usuario[];
}