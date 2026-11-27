import Usuario from "../models/usuario.model.js";

const tabela = [];
let proximoId = 1;

export default {
    async listar() {
        return tabela;
    },

    async buscarPorId(id) {
        return tabela.find((u) => u.id === id) ?? null;
    },

    async buscarPorEmail(email) {
        return tabela.find((u) => u.email === email) ?? null;
    },

    async criar({ nome, email, senhaHash, cpf }) {
        const u = new Usuario({
        id: proximoId++,
        nome,
        email,
        senhaHash,
        cpf,
        criadoEm: new Date(),
        });
        tabela.push(u);
        return u;
    },

    async atualizar(id, dados) {
        const usuario = await this.buscarPorId(id);
        if (!usuario) return null;

        if (dados.nome !== undefined) usuario.nome = dados.nome;
        if (dados.email !== undefined) usuario.email = dados.email;
        if (dados.senhaHash !== undefined) usuario.senhaHash = dados.senhaHash;
        if (dados.cpf !== undefined) usuario.cpf = dados.cpf;

        return usuario;
    },

    async remover(id) {
        const index = tabela.findIndex((u) => u.id === id);
        if (index === -1) return false;

        tabela.splice(index, 1);
        return true;
    },
};