import { useState } from 'react'
import type { Producto, ProductoInput } from './api'

interface Props {
  inicial: Producto | null
  onGuardar: (p: ProductoInput) => Promise<void>
  onCancelar: () => void
}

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
    <form onSubmit={enviar} className="form">
      <h2>{inicial ? 'Editar producto' : 'Nuevo producto'}</h2>
      <label>Nombre<input value={nombre} onChange={(e) => setNombre(e.target.value)} required /></label>
      <label>Categoría<input value={categoria} onChange={(e) => setCategoria(e.target.value)} /></label>
      <label>Precio<input type="number" min="0" step="any" value={precio} onChange={(e) => setPrecio(e.target.value)} required /></label>
      <label>Stock<input type="number" min="0" step="1" value={stock} onChange={(e) => setStock(e.target.value)} required /></label>
      {error && <p className="error">{error}</p>}
      <div className="acciones">
        <button type="submit">Guardar</button>
        <button type="button" className="sec" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}
