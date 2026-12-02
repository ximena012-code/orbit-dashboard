import { Link, useParams } from 'react-router-dom'
import { ORDERS, money } from '../data/orders'

export function OrderDetail() {
  const { id } = useParams()
  const order = ORDERS.find(o => o.id === id)
  if (!order) return <div className="page"><h2>Orden no encontrada</h2><Link to="/orders">Volver</Link></div>
  return (
    <div className="page">
      <Link to="/orders" className="back">← Orders</Link>
      <div className="panel detail">
        <h2>{order.id}</h2>
        <p>{order.customer} · {order.city}</p>
        <div className="detail-grid">
          <div><span>Status</span><strong><span className={`badge ${order.status.toLowerCase()}`}>{order.status}</span></strong></div>
          <div><span>Date</span><strong>{order.date}</strong></div>
          <div><span>Items</span><strong>{order.items}</strong></div>
          <div><span>Total</span><strong>{money(order.total)}</strong></div>
        </div>
        <p className="hint">Detalle tipado con React Router. En un producto real aquí irían timeline, factura y acciones.</p>
      </div>
    </div>
  )
}