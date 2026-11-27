import express from "express";
import cors from "cors";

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

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});