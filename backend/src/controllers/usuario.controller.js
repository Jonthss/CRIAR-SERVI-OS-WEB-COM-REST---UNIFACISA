import bcrypt from "bcrypt";
import repo from "../repositories/usuario.repository.js";

export async function listar(req, res) {
  const usuarios = await repo.listar();
  return res.status(200).json(usuarios);
}

export async function buscarPorId(req, res) {
  const usuario = await repo.buscarPorId(Number(req.params.id));
  if (!usuario) {
    return res.status(404).json({ erro: "Não encontrado" });
  }
  return res.status(200).json(usuario);
}

export async function criar(req, res) {
  const { nome, email, senha, cpf } = req.body ?? {};

  if (!nome || !email || !senha || !cpf) {
    return res.status(400).json({ erro: "Campos obrigatórios" });
  }

  if (nome.length > 120 || email.length > 160) {
    return res.status(400).json({ erro: "Nome ou e-mail excede o tamanho máximo" });
  }

  if (await repo.buscarPorEmail(email)) {
    return res.status(409).json({ erro: "E-mail já cadastrado" });
  }

  try {
    const senhaHash = await bcrypt.hash(senha, 10);
    const usuario = await repo.criar({
      nome,
      email,
      senhaHash,
      cpf: cpf.replace(/\D/g, ""),
    });

    return res.status(201).json(usuario);
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ erro: "E-mail ou CPF já cadastrado" });
    }
    throw err;
  }
}

export async function atualizar(req, res) {
    const id = Number(req.params.id);
    const { nome, email, senha, cpf } = req.body ?? {};

    if (nome !== undefined && nome.length > 120) {
        return res.status(400).json({ erro: "Nome excede o tamanho máximo" });
    }

    if (email !== undefined && email.length > 160) {
        return res.status(400).json({ erro: "E-mail excede o tamanho máximo" });
    }

    if (email) {
        const existente = await repo.buscarPorEmail(email);
        if (existente && existente.id !== id) {
        return res.status(409).json({ erro: "E-mail já cadastrado" });
        }
    }

    const dadosAtualizados = {};
    if (nome !== undefined) dadosAtualizados.nome = nome;
    if (email !== undefined) dadosAtualizados.email = email;
    if (cpf !== undefined) dadosAtualizados.cpf = cpf.replace(/\D/g, "");
    if (senha !== undefined) dadosAtualizados.senhaHash = await bcrypt.hash(senha, 10);

    try {
        const usuario = await repo.atualizar(id, dadosAtualizados);
        if (!usuario) {
        return res.status(404).json({ erro: "Não encontrado" });
        }

        return res.status(200).json(usuario);
    } catch (err) {
        if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ erro: "E-mail ou CPF já cadastrado" });
        }
        throw err;
    }
}

export async function remover(req, res) {
    const removido = await repo.remover(Number(req.params.id));
    if (!removido) {
        return res.status(404).json({ erro: "Não encontrado" });
    }
    return res.sendStatus(204);
}