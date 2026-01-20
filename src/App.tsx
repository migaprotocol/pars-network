import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Validators } from './pages/Validators'
import { Stake } from './pages/Stake'
import { Network } from './pages/Network'
import { Docs } from './pages/Docs'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/validators" element={<Validators />} />
          <Route path="/stake" element={<Stake />} />
          <Route path="/network" element={<Network />} />
          <Route path="/docs" element={<Docs />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
