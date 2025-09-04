import * as ReceitaService from "../service/receitaService.js";

export async function criarReceita(req, res) {
  try {
    const nova = await ReceitaService.registrar(req.body);
    res.status(201).json({ sucesso: true, receita: nova });
  } catch (err) {
    res.status(500).json({ sucesso: false, erro: err.message });
  }
}

export async function buscarPorId(req, res) {
  try {
    const receita = await ReceitaService.consultarPorId(req.params.id);
    if (receita) {
      res.json(receita);
    } else {
      res.status(404).json({ erro: "Receita não encontrada" });
    }
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
}

export async function buscarPorIngrediente(req, res) {
  try {
    const receitas = await ReceitaService.consultarPorIngrediente(req.query.q);
    res.json(receitas);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
}

export async function listarTodas(req, res) {
  try {
    const receitas = await ReceitaService.consultarTodas();
    res.json(receitas);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
}

export async function removerReceita(req, res) {
  try {
    const removida = await ReceitaService.deletar(req.params.id, req.user.id);
    if (removida) {
      res.json({ sucesso: true });
    } else {
      res.status(403).json({ erro: "Não autorizado ou receita não encontrada" });
    }
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
}
