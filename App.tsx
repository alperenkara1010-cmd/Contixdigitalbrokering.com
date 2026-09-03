import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import ProgressBar from './components/common/ProgressBar'

// Pages
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ForwarderDirectory from './pages/ForwarderDirectory'
import TradingDesk from './pages/TradingDesk'

function App() {
  return (
    <>
      <ProgressBar />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forwarders" element={<ForwarderDirectory />} />
          <Route path="/trading" element={<TradingDesk />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" />
    </>
  )
}

export default App