import { useEffect, useState } from 'react'
import { api } from './api'
import type { Producto, ProductoInput } from './api'
import ProductoForm from './ProductoForm'
import './index.css'

const STOCK_BAJO = 5
const moneda = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 })

export default function App() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [busqueda, setBusqueda] = useState('')
  const [editando, setEditando] = useState<Producto | null>(null)
  const [mostrarForm, setMostrarForm] = useState(false)
  const [error, setError] = useState('')

  async function cargar() {
    try {
      setProductos(await api.listar(busqueda))
      setError('')
    } catch (e) {
      setError((e as Error).message)
    }
  }

  // Recarga la lista al cambiar la búsqueda
  useEffect(() => { cargar() }, [busqueda])

  async function guardar(p: ProductoInput) {
    if (editando) await api.actualizar(editando.id, p)
    else await api.crear(p)
    cerrarForm()
    cargar()
  }

  async function eliminar(p: Producto) {
    if (!confirm(`¿Eliminar "${p.nombre}"?`)) return
    await api.eliminar(p.id)
    cargar()
  }

  function cerrarForm() { setMostrarForm(false); setEditando(null) }

  const valorTotal = productos.reduce((s, p) => s + p.precio * p.stock, 0)
  const bajos = productos.filter((p) => p.stock <= STOCK_BAJO).length

  return (
    <main>
      <h1>Sistema de Inventario</h1>

      <section className="resumen">
        <div><strong>{productos.length}</strong><span>Productos</span></div>
        <div><strong>{moneda.format(valorTotal)}</strong><span>Valor del inventario</span></div>
        <div><strong>{bajos}</strong><span>Con stock bajo</span></div>
      </section>

      <div className="barra">
        <input placeholder="Buscar por nombre o categoría..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        <button onClick={() => { setEditando(null); setMostrarForm(true) }}>+ Nuevo producto</button>
      </div>

      {error && <p className="error">{error}</p>}

      {mostrarForm && <ProductoForm key={editando?.id ?? 'nuevo'} inicial={editando} onGuardar={guardar} onCancelar={cerrarForm} />}

      <table>
        <thead>
          <tr><th>ID</th><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Stock</th><th></th></tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nombre}</td>
              <td>{p.categoria}</td>
              <td>{moneda.format(p.precio)}</td>
              <td className={p.stock <= STOCK_BAJO ? 'bajo' : ''}>{p.stock}</td>
              <td className="acciones">
                <button className="sec" onClick={() => { setEditando(p); setMostrarForm(true) }}>Editar</button>
                <button className="peligro" onClick={() => eliminar(p)}>Eliminar</button>
              </td>
            </tr>
          ))}
          {productos.length === 0 && <tr><td colSpan={6} className="vacio">No hay productos</td></tr>}
        </tbody>
      </table>
    </main>
  )
}
