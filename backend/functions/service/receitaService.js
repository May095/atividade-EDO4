import * as ReceitaModel from "../model/receitaModel.js";

export async function registrar(dto) {
  return await ReceitaModel.createReceita(dto);
}

export async function consultarPorId(id) {
  return await ReceitaModel.getReceitaById(id);
}

export async function consultarPorIngrediente(ingrediente) {
  return await ReceitaModel.getReceitasByIngrediente(ingrediente);
}

export async function consultarTodas() {
  return await ReceitaModel.getAllReceitas();
}

export async function deletar(id, usuarioId) {
  return await ReceitaModel.deleteReceita(id, usuarioId);
}
