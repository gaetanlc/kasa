import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Accueil from './pages/Accueil'
import Logement from './pages/Logement'
import APropos from './pages/Apropos'
import Erreur from './pages/Erreur'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/logement/:id" element={<Logement />} />
          <Route path="/apropos" element={<APropos />} />
          <Route path="*" element={<Erreur />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App