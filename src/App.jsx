import { useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

import Raikkonen from './pages/Raikkonen.jsx'
import Senna from './pages/Senna.jsx'
import Hamilton from './pages/Hamilton.jsx'
import Leclerc from './pages/Leclerc.jsx'
import Hunt from './pages/Hunt.jsx'

function App() {
  const [paginaAtiva, setPaginaAtiva] = useState('Raikkonen')

  function renderizarPagina() {
    if (paginaAtiva === 'Senna') return <Senna />
    if (paginaAtiva === 'Hamilton') return <Hamilton />
    if (paginaAtiva === 'Leclerc') return <Leclerc />
    if (paginaAtiva === 'Hunt') return <Hunt />
    return <Raikkonen />
  }

  return (
    <>
      <Header paginaAtiva={paginaAtiva} aoMudarPagina={setPaginaAtiva} />
      <main className="conteudo-principal">
        {renderizarPagina()}
      </main>
      <Footer />
    </>
  )
}

export default App