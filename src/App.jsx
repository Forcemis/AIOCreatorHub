import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🚀 AIOCreatorHub</h1>
        <p>Your AI-Powered Creator Platform</p>
      </header>
      <main className="app-main">
        <div className="card">
          <button onClick={() => setCount((count) => count + 1)}>
            Count is {count}
          </button>
          <p>
            Welcome to AIOCreatorHub! This is your starting point for building amazing creator tools.
          </p>
        </div>
      </main>
    </div>
  )
}

export default App
