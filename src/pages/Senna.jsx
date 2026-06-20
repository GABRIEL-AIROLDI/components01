import './Senna.css'

export default function Senna() {
  return (
    <div className="senna-container">
      <div className="senna-header">
        <span className="senna-team">WILLIAMS RACING</span>
        <h1 className="senna-title">Ayrton Senna</h1>
        <p className="senna-subtitle">"No que diz respeito ao empenho e à dedicação, não existe meio termo. Ou você faz uma coisa bem feita ou não faz."</p>
      </div>
      <div className="senna-gallery">
        <div className="senna-card">
          <div className="senna-image-wrapper">
            <img
              className="senna-img"
              src="https://i.pinimg.com/236x/0a/58/0b/0a580b07235c533c35d7e133651adc90.jpg"
              alt="Senna"
            />
          </div>
          <div className="senna-card-content">
            <h2>A Lenda</h2>
            <p>Mágica e genialidade debaixo de chuva.</p>
          </div>
        </div>
        <div className="senna-card">
          <div className="senna-image-wrapper">
            <img
              className="senna-img"
              src="https://esportenewsmundo.com.br/wp-content/uploads/2022/05/ayrton-1-1024x768.jpeg"
              alt="Senna Williams"
            />
          </div>
          <div className="senna-card-content">
            <h2>Foco Absoluto</h2>
            <p>A busca implacável pela perfeição e pelo limite da máquina.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
