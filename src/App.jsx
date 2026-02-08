import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import TeamPage from './pages/TeamPage'
import KonzeptPage from './pages/KonzeptPage'
import FotosPage from './pages/FotosPage'
import OeffnungszeitenPage from './pages/OeffnungszeitenPage'
import KontaktPage from './pages/KontaktPage'
import AnmeldungsformularePage from './pages/AnmeldungsformularePage'
import AngebotUndPreisePage from './pages/AngebotUndPreisePage'
import FrueheSprachbildungPage from './pages/FrueheSprachbildungPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/konzept" element={<KonzeptPage />} />
          <Route path="/fotos" element={<FotosPage />} />
          <Route path="/oeffnungszeiten" element={<OeffnungszeitenPage />} />
          <Route path="/kontakt" element={<KontaktPage />} />
          <Route path="/anmeldungsformulare" element={<AnmeldungsformularePage />} />
          <Route path="/angebot-und-preise" element={<AngebotUndPreisePage />} />
          <Route path="/fruehe-sprachbildung" element={<FrueheSprachbildungPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
