import './Hunt.css'

export default function Hunt() {
  return (
    <div className="hunt-container">
      <div className="hunt-header">
        <span className="hunt-team">MARLBORO McLAREN</span>
        <h1 className="hunt-title">James Hunt</h1>
        <p className="hunt-subtitle">"A vida é muito curta para não se divertir, e correr no limite é a minha diversão."</p>
      </div>
      <div className="hunt-gallery">
        <div className="hunt-card">
          <div className="hunt-image-wrapper">
            <img
              className="hunt-img"
              src="https://s2.glbimg.com/aNPgm7cbTPu43Cx0BvH6cs4oD2TsKyb72yvyI9tWL7RIoz-HdGixxa_8qOZvMp3w/e.glbimg.com/og/ed/f/original/2013/09/02/james-hunt-1976-f12.jpg"
              alt="Hunt"
            />
          </div>
          <div className="hunt-card-content">
            <h2>O Rebelde</h2>
            <p>Carisma inigualável e um talento explosivo.</p>
          </div>
        </div>
        <div className="hunt-card">
          <div className="hunt-image-wrapper">
            <img
              className="hunt-img"
              src="https://cdn.shopify.com/s/files/1/1566/2889/files/gettyimages-567805449-612x612.jpg?v=1647368766"
              alt="Hunt Carro"
            />
          </div>
          <div className="hunt-card-content">
            <h2>Rockstar da Pista</h2>
            <p>Desafiando regras e quebrando os padrões da F1.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
