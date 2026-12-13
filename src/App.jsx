import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function Home() {
  return <h1 className="text-3xl font-bold text-teal-600">Home page YAYYAYAYAY</h1>
}

function About() {
  return <h1 className="text-3xl font-bold text-rose-500">About page</h1>
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="flex gap-4 p-4 border-b">
        <Link to="/" className="underline">Home</Link>
        <Link to="/about" className="underline">About</Link>
      </nav>
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}