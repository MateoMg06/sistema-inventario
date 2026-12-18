import { useState } from 'react'
import type { Producto, ProductoInput } from './api'

interface Props {
  inicial: Producto | null
  onGuardar: (p: ProductoInput) => Promise<void>
  onCancelar: () => void
}

const INPUT = 'rounded-md bg-white border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none'
const LABEL = 'flex flex-col gap-1 text-sm'

export default function ProductoForm({ inicial, onGuardar, onCancelar }: Props) {
  const [nombre, setNombre] = useState(inicial?.nombre ?? '')
  const [categoria, setCategoria] = useState(inicial?.categoria ?? 'General')
  const [precio, setPrecio] = useState(String(inicial?.precio ?? ''))
  const [stock, setStock] = useState(String(inicial?.stock ?? '0'))
  const [error, setError] = useState('')

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    try {
      await onGuardar({ nombre, categoria, precio: Number(precio), stock: Number(stock) })
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <form onSubmit={enviar} className="mb-4 grid gap-3 rounded-lg bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold">{inicial ? 'Editar producto' : 'Nuevo producto'}</h2>
      <label className={LABEL}>Nombre<input className={INPUT} value={nombre} onChange={(e) => setNombre(e.target.value)} required /></label>
      <label className={LABEL}>Categoría<input className={INPUT} value={categoria} onChange={(e) => setCategoria(e.target.value)} /></label>
      <label className={LABEL}>Precio<input className={INPUT} type="number" min="0" step="any" value={precio} onChange={(e) => setPrecio(e.target.value)} required /></label>
      <label className={LABEL}>Stock<input className={INPUT} type="number" min="0" step="1" value={stock} onChange={(e) => setStock(e.target.value)} required /></label>
      {error && <p className="text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Guardar</button>
        <button type="button" className="rounded-md bg-slate-200 px-4 py-2 hover:bg-slate-300" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}
