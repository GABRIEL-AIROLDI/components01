import './Leclerc.css'

export default function Leclerc() {
  return (
    <div className="leclerc-container">
      <div className="leclerc-header">
        <span className="leclerc-team">SCUDERIA FERRARI</span>
        <h1 className="leclerc-title">Charles Leclerc</h1>
        <p className="leclerc-subtitle">"Correr pela Ferrari é viver um sonho sob a mais alta pressão."</p>
      </div>
      <div className="leclerc-gallery">
        <div className="leclerc-card">
          <div className="leclerc-image-wrapper">
            <img
              className="leclerc-img"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpiFoCk8zhiazidWltZ_N3S05Dx0Edy3rpap3OQzenkQOqlN-5tU4plVOT&s=10"
              alt="Leclerc"
            />
          </div>
          <div className="leclerc-card-content">
            <h2>O Predestinado</h2>
            <p>Velocidade pura em voltas de qualificação.</p>
          </div>
        </div>
        <div className="leclerc-card">
          <div className="leclerc-image-wrapper">
            <img
              className="leclerc-img"
              src="https://motorshow.com.br/wp-content/uploads/sites/2/2025/05/leclerc01.jpg"
              alt="Leclerc Ferrari"
            />
          </div>
          <div className="leclerc-card-content">
            <h2>Sangue Frio</h2>
            <p>Carregando as esperanças do Cavallino Rampante.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
