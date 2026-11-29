import express from "express";
import cors from "cors";
import pool from "./src/database/connection.js";
import usuarioRoutes from "./src/routes/usuario.routes.js";
import authRoutes from "./src/routes/auth.routes.js";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/aluno", (req, res) => {
    res.status(200).json({
        nome: "Jonathas Oliveira",
        curso: "Análise e Desenvolvimento de Sistemas",
        matricula: "2525050055",
    });
});

app.get("/aluno/:matricula", (req, res) => {
    const { matricula } = req.params;
    res.status(200).json({ matricula });
});

app.use("/usuarios", usuarioRoutes);
app.use("/auth", authRoutes);

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ erro: "JSON inválido" });
    }
    console.error(err);
    return res.status(500).json({ erro: "Erro interno do servidor" });
});

await pool.query("SELECT 1");
console.log("Conectado ao MySQL com sucesso!");

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});