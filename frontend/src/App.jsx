import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Detection from './pages/Detection'
import AboutAlzheimers from './pages/AboutAlzheimers'
import AboutProject from './pages/AboutProject'
import Team from './pages/Team'

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detect" element={<Detection />} />
          <Route path="/about-alzheimers" element={<AboutAlzheimers />} />
          <Route path="/about-project" element={<AboutProject />} />
          <Route path="/team" element={<Team />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
