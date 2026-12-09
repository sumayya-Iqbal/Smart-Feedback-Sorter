
import './App.css'
import Home from './pages/Home'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-icon">SF</div>
          <div>
            <h1>Smart Feedback Sorter</h1>
            <p>AI-powered feedback management</p>
          </div>
        </div>

        <div className="header-status">
          <span className="status-dot"></span>
          System Ready
        </div>
      </header>

      <main className="main-content">
        <Home />
      </main>

      <footer className="footer">
        Smart Feedback Sorter · Powered by AI
      </footer>
    </div>
  )
}

export default App
