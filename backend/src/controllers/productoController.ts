import { Request, Response, NextFunction } from "express";
import * as service from "../services/productoService";
import { ProductoInput } from "../services/productoService";

// Valida el cuerpo de la petición; devuelve el producto o un mensaje de error
function validar(body: any): { data?: ProductoInput; error?: string } {
  const nombre = String(body?.nombre ?? "").trim();
  const categoria = String(body?.categoria ?? "General").trim() || "General";
  const precio = Number(body?.precio);
  const stock = Number(body?.stock ?? 0);
  if (!nombre) return { error: "El nombre es obligatorio" };
  if (!Number.isFinite(precio) || precio < 0) return { error: "El precio debe ser un número mayor o igual a 0" };
  if (!Number.isInteger(stock) || stock < 0) return { error: "El stock debe ser un entero mayor o igual a 0" };
  return { data: { nombre, categoria, precio, stock } };
}

const idDe = (req: Request) => Number(req.params.id);

export async function listar(req: Request, res: Response, next: NextFunction) {
  try {
    res.json(await service.listar(req.query.q as string | undefined));
  } catch (e) { next(e); }
}

export async function obtener(req: Request, res: Response, next: NextFunction) {
  try {
    const p = await service.obtener(idDe(req));
    p ? res.json(p) : res.status(404).json({ error: "Producto no encontrado" });
  } catch (e) { next(e); }
}

export async function crear(req: Request, res: Response, next: NextFunction) {
  try {
    const { data, error } = validar(req.body);
    if (!data) return res.status(400).json({ error });
    res.status(201).json(await service.crear(data));
  } catch (e) { next(e); }
}

export async function actualizar(req: Request, res: Response, next: NextFunction) {
  try {
    const { data, error } = validar(req.body);
    if (!data) return res.status(400).json({ error });
    const p = await service.actualizar(idDe(req), data);
    p ? res.json(p) : res.status(404).json({ error: "Producto no encontrado" });
  } catch (e) { next(e); }
}

export async function eliminar(req: Request, res: Response, next: NextFunction) {
  try {
    (await service.eliminar(idDe(req)))
      ? res.status(204).end()
      : res.status(404).json({ error: "Producto no encontrado" });
  } catch (e) { next(e); }
}
