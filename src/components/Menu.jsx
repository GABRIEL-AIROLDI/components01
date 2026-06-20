function Menu({ paginaAtiva, aoMudarPagina }) {
  const paginas = ['Raikkonen', 'Senna', 'Hamilton', 'Leclerc', 'Hunt']

  return (
    <nav className="menu" aria-label="Menu de Pilotos">
      {paginas.map((pagina) => (
        <button
          key={pagina}
          className={paginaAtiva === pagina ? 'menu-link ativo' : 'menu-link'}
          onClick={() => aoMudarPagina(pagina)}
        >
          {pagina}
        </button>
      ))}
    </nav>
  )
}
export default Menu