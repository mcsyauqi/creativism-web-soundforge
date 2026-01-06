import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import Studio from './pages/Studio'
import Portfolio from './pages/Portfolio'
import Engineers from './pages/Engineers'
import Booking from './pages/Booking'
import Contact from './pages/Contact'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="studio" element={<Studio />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="engineers" element={<Engineers />} />
        <Route path="booking" element={<Booking />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  )
}

export default App
