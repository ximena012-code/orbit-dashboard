import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ORDERS, OrderStatus, money } from '../data/orders'

const STATUSES: Array<'All' | OrderStatus> = ['All', 'Paid', 'Pending', 'Shipped', 'Refunded']

export function Orders() {
  const [q, setQ] = useState('')
  const [status, setStatus] = useState<'All' | OrderStatus>('All')
  const [sort, setSort] = useState<'date' | 'total'>('date')

  const rows = useMemo(() => {
    let list = ORDERS.filter(o => {
      const s = q.trim().toLowerCase()
      const okQ = !s || o.id.toLowerCase().includes(s) || o.customer.toLowerCase().includes(s) || o.city.toLowerCase().includes(s)
      const okS = status === 'All' || o.status === status
      return okQ && okS
    })
    list = [...list].sort((a, b) => sort === 'total' ? b.total - a.total : b.date.localeCompare(a.date))
    return list
  }, [q, status, sort])

  return (
    <div className="page">
      <div className="toolbar">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar orden, cliente o ciudad..." />
        <select value={status} onChange={e => setStatus(e.target.value as any)}>
          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={sort} onChange={e => setSort(e.target.value as any)}>
          <option value="date">Ordenar por fecha</option>
          <option value="total">Ordenar por total</option>
        </select>
      </div>

      <div className="table-wrap panel">
        <table>
          <thead>
            <tr>
              <th>Order</th><th>Customer</th><th>City</th><th>Items</th><th>Status</th><th>Total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(o => (
              <tr key={o.id}>
                <td><Link to={`/orders/${o.id}`}>{o.id}</Link></td>
                <td>{o.customer}</td>
                <td>{o.city}</td>
                <td>{o.items}</td>
                <td><span className={`badge ${o.status.toLowerCase()}`}>{o.status}</span></td>
                <td>{money(o.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}