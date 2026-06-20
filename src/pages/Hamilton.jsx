import './Hamilton.css'

export default function Hamilton() {
  return (
    <div className="hamilton-container">
      <div className="hamilton-header">
        <span className="hamilton-team">SCUDERIA FERRARI</span>
        <h1 className="hamilton-title">Lewis Hamilton</h1>
        <p className="hamilton-subtitle">"Ainda há tempo para mudar o mundo, basta continuar acreditando e forçando os limites."</p>
      </div>
      <div className="hamilton-gallery">
        <div className="hamilton-card">
          <div className="hamilton-image-wrapper">
            {}
            <img 
              className="hamilton-img" 
              src="/imagens/hamilton1.png" 
              alt="Hamilton Ferrari" 
            />
          </div>
          <div className="hamilton-card-content">
            <h2>O Recordista</h2>
            <p>O talento que reescreveu os livros de história — agora em vermelho.</p>
          </div>
        </div>
        <div className="hamilton-card">
          <div className="hamilton-image-wrapper">
            <img
              className="hamilton-img"
              src="https://upload.wikimedia.org/wikipedia/commons/1/18/Lewis_Hamilton_2016_Malaysia_2.jpg"
              alt="Hamilton Corrida"
            />
          </div>
          <div className="hamilton-card-content">
            <h2>Hammer Time</h2>
            <p>Ritmo alucinante no momento mais crítico da corrida.</p>
          </div>
        </div>
      </div>
    </div>
  )
}