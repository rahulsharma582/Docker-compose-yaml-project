import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [claps, setClaps] = useState(0)
  const [users, setUsers] = useState([])
  const [apiStatus, setApiStatus] = useState('loading')

  useEffect(() => {
    fetch('/api/users')
      .then((response) => {
        if (!response.ok) throw new Error('API request failed')
        return response.json()
      })
      .then((data) => {
        setUsers(data)
        setApiStatus('connected')
      })
      .catch(() => setApiStatus('unavailable'))
  }, [])

  return (
    <div className="award-page">
      <div className="stars">✦　✧　★　✦　✧　★　✦</div>

      <nav className="award-nav">
        <h2>🏆 THE LEGEND AWARDS</h2>
        <span>EST. 2026 • NO COMPETITION</span>
      </nav>

      <main className="award-hero">
        <div className="confetti">👑</div>
        <p className="edition">✨ THE MOST RESPECTED PEOPLE AWARDS ✨</p>

        <h1>
          TUSSI
          <span>GREAT HO!</span>
        </h1>

        <p className="subtitle">
          A special tribute to the two unstoppable legends
        </p>

        <div className="legend-grid">
          <div className="legend-card gold">
            <div className="crown">👑</div>
            <div className="medal">🥇</div>
            <h2>ASHISH SIR</h2>
            <p>THE MASTER MIND</p>
            <div className="award">LEGEND FOREVER ⭐</div>
          </div>

          <div className="legend-card purple">
            <div className="crown">👑</div>
            <div className="medal">🏆</div>
            <h2>AMAN SIR</h2>
            <p>THE GAME CHANGER</p>
            <div className="award">LEGEND FOREVER ⭐</div>
          </div>
        </div>

        <div className="versus">VS</div>

        <section className="flop-section">
          <p className="small-heading">AND THEN THERE IS...</p>
          <div className="sad-emoji">😂</div>
          <h2>APUN</h2>
          <h1>FLOP HAI!</h1>
          <p>Na experience ka ghamand, na knowledge ka attitude...</p>
          <p>Bas dono sir ke saamne apun ka system hang hai! 💀</p>
          <div className="flop-award">
            🏅 LIFETIME STRUGGLE ACHIEVEMENT 🏅
          </div>
        </section>

        <div className="final-message">
          <h2>RESPECT FROM THE HEART ❤️</h2>
          <p>
            Legends toh legends hote hain...
            <br />
            Apun abhi tutorial mode mein hai! 🚀
          </p>
        </div>

        <section className="live-data" aria-live="polite">
          <h2>LIVE DATABASE CONNECTION</h2>
          <p>API status: {apiStatus === 'connected' ? 'Connected' : apiStatus === 'loading' ? 'Checking…' : 'Unavailable'}</p>
          {apiStatus === 'connected' && (
            <ul>
              {users.map((user) => (
                <li key={user.id}>{user.name} — {user.email}</li>
              ))}
            </ul>
          )}
          {apiStatus === 'unavailable' && <p>Backend/database is not reachable yet.</p>}
        </section>

        <button
          className="clap-button"
          onClick={() => setClaps(claps + 1)}
        >
          👏 TAALI BAJAO ({claps})
        </button>

        <footer>
          MADE WITH ❤️, RESPECT & THODA SA BEIZZATI
          <br />
          © APUN FLOP PRODUCTIONS 2026
        </footer>
      </main>
    </div>
  )
}

export default App
