import { pool } from "../db";

export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
}

export type ProductoInput = Omit<Producto, "id">;

const COLUMNAS = "id, nombre, categoria, precio::float AS precio, stock";

export async function listar(busqueda?: string): Promise<Producto[]> {
  const { rows } = await pool.query(
    `SELECT ${COLUMNAS} FROM productos
     WHERE $1::text IS NULL OR nombre ILIKE '%' || $1 || '%' OR categoria ILIKE '%' || $1 || '%'
     ORDER BY id`,
    [busqueda || null]
  );
  return rows;
}

export async function obtener(id: number): Promise<Producto | undefined> {
  const { rows } = await pool.query(`SELECT ${COLUMNAS} FROM productos WHERE id = $1`, [id]);
  return rows[0];
}

export async function crear(p: ProductoInput): Promise<Producto> {
  const { rows } = await pool.query(
    `INSERT INTO productos (nombre, categoria, precio, stock)
     VALUES ($1, $2, $3, $4) RETURNING ${COLUMNAS}`,
    [p.nombre, p.categoria, p.precio, p.stock]
  );
  return rows[0];
}

export async function actualizar(id: number, p: ProductoInput): Promise<Producto | undefined> {
  const { rows } = await pool.query(
    `UPDATE productos SET nombre = $1, categoria = $2, precio = $3, stock = $4
     WHERE id = $5 RETURNING ${COLUMNAS}`,
    [p.nombre, p.categoria, p.precio, p.stock, id]
  );
  return rows[0];
}

export async function eliminar(id: number): Promise<boolean> {
  const { rowCount } = await pool.query("DELETE FROM productos WHERE id = $1", [id]);
  return (rowCount ?? 0) > 0;
}
