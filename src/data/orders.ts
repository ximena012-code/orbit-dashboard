export type OrderStatus = 'Paid' | 'Pending' | 'Refunded' | 'Shipped'

export type Order = {
  id: string
  customer: string
  city: string
  total: number
  status: OrderStatus
  items: number
  date: string
}

export const ORDERS: Order[] = [
  { id: 'ORD-1042', customer: 'Laura Méndez', city: 'Medellín', total: 429000, status: 'Paid', items: 2, date: '2026-11-28' },
  { id: 'ORD-1041', customer: 'Carlos Ríos', city: 'Bogotá', total: 189000, status: 'Shipped', items: 1, date: '2026-11-27' },
  { id: 'ORD-1040', customer: 'Ana Torres', city: 'Cali', total: 538000, status: 'Pending', items: 3, date: '2026-11-27' },
  { id: 'ORD-1039', customer: 'Julián Pérez', city: 'Barranquilla', total: 129000, status: 'Paid', items: 1, date: '2026-11-26' },
  { id: 'ORD-1038', customer: 'Sofía Vargas', city: 'Medellín', total: 319000, status: 'Refunded', items: 1, date: '2026-11-25' },
  { id: 'ORD-1037', customer: 'Diego Núñez', city: 'Pereira', total: 708000, status: 'Shipped', items: 4, date: '2026-11-24' },
  { id: 'ORD-1036', customer: 'Valentina Gómez', city: 'Bogotá', total: 259000, status: 'Paid', items: 1, date: '2026-11-24' },
  { id: 'ORD-1035', customer: 'Andrés Molina', city: 'Manizales', total: 149000, status: 'Pending', items: 1, date: '2026-11-23' },
]

export const money = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n)