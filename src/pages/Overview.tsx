import { Link } from 'react-router-dom'
import { ORDERS, money } from '../data/orders'

export function Overview() {
  const revenue = ORDERS.filter(o => o.status === 'Paid' || o.status === 'Shipped').reduce((a, b) => a + b.total, 0)
  const pending = ORDERS.filter(o => o.status === 'Pending').length
  const shipped = ORDERS.filter(o => o.status === 'Shipped').length
  const max = Math.max(...ORDERS.map(o => o.total))

  return (
    <div className="page">
      <section className="kpis">
        <article><span>Revenue (paid/shipped)</span><strong>{money(revenue)}</strong></article>
        <article><span>Pending orders</span><strong>{pending}</strong></article>
        <article><span>Shipped</span><strong>{shipped}</strong></article>
        <article><span>Tickets today</span><strong>12</strong></article>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Sales mix</h2>
          <Link to="/orders">Open orders</Link>
        </div>
        <div className="bars">
          {ORDERS.slice(0, 6).map(o => (
            <div key={o.id} className="bar-row">
              <span>{o.id}</span>
              <div className="bar"><i style={{ width: `${(o.total / max) * 100}%` }} /></div>
              <strong>{money(o.total)}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}