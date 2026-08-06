import { lazy, Suspense, useState } from 'react'
import './App.css'

const PofChatPanel = lazy(() =>
  import('./PofChatPanel').then((m) => ({ default: m.PofChatPanel })),
)

function App() {
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <div className="host-shell">
      <main className="host-main">
        <p>mfe-host-cra</p>
        <button type="button" onClick={() => setChatOpen((open) => !open)}>
          {chatOpen ? 'Hide chat' : 'Open chat'}
        </button>
      </main>

      {chatOpen ? (
        <aside className="host-chat-slot" aria-label="Chat">
          <Suspense fallback={<p>Loading chat…</p>}>
            <PofChatPanel />
          </Suspense>
        </aside>
      ) : null}
    </div>
  )
}

export default App
