import { NavLink, Outlet } from 'react-router-dom'

export function Layout() {
  return (
    <div className="app">
      <aside className="side">
        <div className="logo">Orb<span>it</span></div>
        <nav>
          <NavLink to="/" end>Overview</NavLink>
          <NavLink to="/orders">Orders</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
        <div className="side-foot">Frontend portfolio · Ximena</div>
      </aside>
      <div className="main">
        <header className="top">
          <div>
            <p className="eyebrow">Operations</p>
            <h1>Commerce control center</h1>
          </div>
          <div className="pill">Live mock data</div>
        </header>
        <Outlet />
      </div>
    </div>
  )
}