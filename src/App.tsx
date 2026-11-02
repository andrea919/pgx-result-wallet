import messages from './data/messages.json'

// Placeholder page until the pages and shared layout are added.
function App() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold text-pine-deep">PGx Result Wallet</h1>
      <p className="mt-2 text-ink-muted">{messages.notices.websiteFooter}</p>
    </main>
  )
}

export default App
