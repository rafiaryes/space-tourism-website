import { Link, Route, Routes } from 'react-router'

function PagePlaceholder({ title }: { title: string }) {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-wide">{title}</h1>
      <p className="text-slate-300">
        Space Tourism setup ready (React + Vite + TypeScript + Tailwind CSS + React Router).
      </p>
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <nav className="mb-8 flex gap-6 text-sm uppercase tracking-widest text-slate-300">
        <Link className="hover:text-white" to="/">00 Home</Link>
        <Link className="hover:text-white" to="/destination">01 Destination</Link>
        <Link className="hover:text-white" to="/crew">02 Crew</Link>
        <Link className="hover:text-white" to="/technology">03 Technology</Link>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<PagePlaceholder title="Home" />} />
          <Route path="/destination" element={<PagePlaceholder title="Destination" />} />
          <Route path="/crew" element={<PagePlaceholder title="Crew" />} />
          <Route path="/technology" element={<PagePlaceholder title="Technology" />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
