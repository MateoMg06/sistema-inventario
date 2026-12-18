import { useEffect, useState } from 'react'
import { api } from './api'
import type { Producto, ProductoInput } from './api'
import ProductoForm from './ProductoForm'

const STOCK_BAJO = 5
const moneda = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 })

function Tarjeta({ valor, texto }: { valor: React.ReactNode; texto: string }) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <p className="text-xl font-bold">{valor}</p>
      <p className="text-sm text-slate-500">{texto}</p>
    </div>
  )
}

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
    <main className="mx-auto max-w-4xl px-4 py-6 text-slate-800">
      <h1 className="mb-6 text-3xl font-bold">Sistema de Inventario</h1>

      <section className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Tarjeta valor={productos.length} texto="Productos" />
        <Tarjeta valor={moneda.format(valorTotal)} texto="Valor del inventario" />
        <Tarjeta valor={bajos} texto="Con stock bajo" />
      </section>

      <div className="mb-4 flex gap-2">
        <input className="flex-1 rounded-md bg-white border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none" placeholder="Buscar por nombre o categoría..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        <button className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700" onClick={() => { setEditando(null); setMostrarForm(true) }}>+ Nuevo producto</button>
      </div>

      {error && <p className="mb-4 text-red-600">{error}</p>}

      {mostrarForm && <ProductoForm key={editando?.id ?? 'nuevo'} inicial={editando} onGuardar={guardar} onCancelar={cerrarForm} />}

      <table className="w-full overflow-hidden rounded-lg bg-white shadow-sm">
        <thead className="bg-slate-100 text-left text-sm">
          <tr><th className="px-3 py-2">ID</th><th className="px-3 py-2">Nombre</th><th className="px-3 py-2">Categoría</th><th className="px-3 py-2">Precio</th><th className="px-3 py-2">Stock</th><th className="px-3 py-2"></th></tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id} className="border-t border-slate-200">
              <td className="px-3 py-2">{p.id}</td>
              <td className="px-3 py-2">{p.nombre}</td>
              <td className="px-3 py-2">{p.categoria}</td>
              <td className="px-3 py-2">{moneda.format(p.precio)}</td>
              <td className={`px-3 py-2 ${p.stock <= STOCK_BAJO ? 'font-bold text-red-600' : ''}`}>{p.stock}</td>
              <td className="whitespace-nowrap px-3 py-2 text-right">
                <button className="mr-2 rounded-md bg-slate-200 px-3 py-1.5 hover:bg-slate-300" onClick={() => { setEditando(p); setMostrarForm(true) }}>Editar</button>
                <button className="rounded-md bg-red-600 px-3 py-1.5 text-white hover:bg-red-700" onClick={() => eliminar(p)}>Eliminar</button>
              </td>
            </tr>
          ))}
          {productos.length === 0 && <tr><td colSpan={6} className="px-3 py-6 text-center text-slate-500">No hay productos</td></tr>}
        </tbody>
      </table>
    </main>
  )
}
