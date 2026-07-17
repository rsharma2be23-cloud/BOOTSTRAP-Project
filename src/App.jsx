import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <h1>Bootstrap is ready</h1>
      <p>Vite and React are working together with a simple starter screen.</p>
      <div className="card">
        <button onClick={() => setCount((value) => value + 1)}>
          Clicks: {count}
        </button>
      </div>
    </main>
  )
}

export default App
