import { useState } from 'react'

export function Settings() {
  const [name, setName] = useState('Ximena Sarrazola')
  const [tz, setTz] = useState('America/Bogota')
  const [saved, setSaved] = useState(false)
  return (
    <div className="page">
      <div className="panel form">
        <h2>Settings</h2>
        <label>Display name<input value={name} onChange={e => setName(e.target.value)} /></label>
        <label>Timezone
          <select value={tz} onChange={e => setTz(e.target.value)}>
            <option value="America/Bogota">America/Bogota</option>
            <option value="America/Mexico_City">America/Mexico_City</option>
            <option value="America/New_York">America/New_York</option>
          </select>
        </label>
        <button onClick={() => setSaved(true)}>Save changes</button>
        {saved && <p className="ok">Preferencias guardadas (mock).</p>}
      </div>
    </div>
  )
}