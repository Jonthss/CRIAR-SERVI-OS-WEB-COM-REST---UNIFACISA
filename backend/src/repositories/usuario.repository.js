import pool from "../database/connection.js";
import Usuario from "../models/usuario.model.js";

export default {
    async listar() {
        const [rows] = await pool.execute("SELECT * FROM usuarios");
        return rows.map(Usuario.fromRow);
    },

    async buscarPorId(id) {
        const [rows] = await pool.execute(
        "SELECT * FROM usuarios WHERE id = ?",
        [id]
        );
        return rows[0] ? Usuario.fromRow(rows[0]) : null;
    },

    async buscarPorEmail(email) {
        const [rows] = await pool.execute(
        "SELECT * FROM usuarios WHERE email = ?",
        [email]
        );
        return rows[0] ? Usuario.fromRow(rows[0]) : null;
    },

    async criar({ nome, email, senhaHash, cpf }) {
        const [r] = await pool.execute(
        `INSERT INTO usuarios (nome, email, senha_hash, cpf)
        VALUES (?, ?, ?, ?)`,
        [nome, email, senhaHash, cpf]
        );
        return this.buscarPorId(r.insertId);
    },

    async atualizar(id, dados) {
        const campos = [];
        const valores = [];

        if (dados.nome !== undefined) {
        campos.push("nome = ?");
        valores.push(dados.nome);
        }
        if (dados.email !== undefined) {
        campos.push("email = ?");
        valores.push(dados.email);
        }
        if (dados.senhaHash !== undefined) {
        campos.push("senha_hash = ?");
        valores.push(dados.senhaHash);
        }
        if (dados.cpf !== undefined) {
        campos.push("cpf = ?");
        valores.push(dados.cpf);
        }

        if (campos.length === 0) return this.buscarPorId(id);

        valores.push(id);
        const [r] = await pool.execute(
        `UPDATE usuarios SET ${campos.join(", ")} WHERE id = ?`,
        valores
        );

        if (r.affectedRows === 0) return null;
        return this.buscarPorId(id);
    },

    async remover(id) {
        const [r] = await pool.execute("DELETE FROM usuarios WHERE id = ?", [id]);
        return r.affectedRows > 0;
    },
};