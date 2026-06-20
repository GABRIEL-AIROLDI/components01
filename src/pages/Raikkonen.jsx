import './Raikkonen.css'

export default function Raikkonen() {
  return (
    <div className="kimi-container">
      <div className="kimi-header">
        <span className="kimi-team">SCUDERIA FERRARI</span>
        <h1 className="title">Kimi Räikkönen</h1>
        <p className="subtitle">"A verdadeira elegância na pista nasce da força bruta e da velocidade inabalável."</p>
      </div>
      <div className="gallery">
        <div className="card">
          <div className="image-wrapper">
            <img
              className="kimi-img"
              src="https://media.formula1.com/image/upload/c_lfill,w_3392/q_auto/v1740000001/content/dam/fom-website/manual/races/Random/RaikkonenFeature/3%20Rai%20junior.webp"
              alt="Kimi Jovem"
            />
          </div>
          <div className="card-content">
            <h2>O Iceman</h2>
            <p>Frieza calculista em altas velocidades.</p>
          </div>
        </div>
        <div className="card">
          <div className="image-wrapper">
            <img
              className="kimi-img"
              src="https://s2.glbimg.com/7KGueVYCWOPRTmiA7TunvK4q0j9b2qZAP7FqGSTgY5_1TwdDrUvV0-A0OH2NtVCS/s.glbimg.com/es/ge/f/original/2012/03/15/raikkonen1.jpg"
              alt="Kimi F1"
            />
          </div>
          <div className="card-content">
            <h2>Puro Instinto</h2>
            <p>Velocidade bruta e precisão extrema nas curvas.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
