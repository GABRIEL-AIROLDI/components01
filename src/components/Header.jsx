import Menu from './Menu.jsx'

function Header({ paginaAtiva, aoMudarPagina }) {
  return (
    <header className="header">
      <Menu paginaAtiva={paginaAtiva} aoMudarPagina={aoMudarPagina} />
    </header>
  )
}
export default Header