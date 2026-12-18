export interface Producto {
  id: number
  nombre: string
  categoria: string
  precio: number
  stock: number
}
export type ProductoInput = Omit<Producto, 'id'>

const BASE = '/api/productos'

async function pedir<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || 'Error en la petición')
  }
  return res.status === 204 ? (undefined as T) : res.json()
}

export const api = {
  listar: (q = '') => pedir<Producto[]>(`${BASE}?q=${encodeURIComponent(q)}`),
  crear: (p: ProductoInput) => pedir<Producto>(BASE, { method: 'POST', body: JSON.stringify(p) }),
  actualizar: (id: number, p: ProductoInput) =>
    pedir<Producto>(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(p) }),
  eliminar: (id: number) => pedir<void>(`${BASE}/${id}`, { method: 'DELETE' }),
}
