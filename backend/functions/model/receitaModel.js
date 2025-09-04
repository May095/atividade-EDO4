import { query } from "./pool.js";

// Criar uma receita
export async function createReceita({ titulo, descricao, ingredientes, usuarioId }) {
  const result = await query(
    `INSERT INTO receitas (titulo, descricao, ingredientes, usuario_id)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [titulo, descricao, ingredientes, usuarioId]
  );
  return result.rows[0];
}

// Buscar por ID
export async function getReceitaById(id) {
  const result = await query("SELECT * FROM receitas WHERE id = $1", [id]);
  return result.rows[0];
}

// Buscar por ingrediente
export async function getReceitasByIngrediente(ingrediente) {
  const result = await query(
    "SELECT * FROM receitas WHERE ingredientes ILIKE $1",
    [`%${ingrediente}%`]
  );
  return result.rows;
}

// Listar todas
export async function getAllReceitas() {
  const result = await query("SELECT * FROM receitas");
  return result.rows;
}

// Deletar (somente do autor)
export async function deleteReceita(id, usuarioId) {
  const result = await query(
    "DELETE FROM receitas WHERE id = $1 AND usuario_id = $2 RETURNING *",
    [id, usuarioId]
  );
  return result.rows[0];
}
