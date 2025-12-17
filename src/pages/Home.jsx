
import { Link } from 'react-router-dom'
import prefl from '../assets/images/laisa pf.png'


const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Olá, conheça <span className="highlight">GLOW </span></h1>
            <h2>BEAUTY CLINIC</h2>
            <p>
              Nossa clínica especializada oferece um serviço seguro e eficaz para a remoção de tatuagens indesejadas. Utilizamos tecnologia de ponta, principalmente o laser de última geração (Q-Switched), que fragmenta as partículas de tinta da tatuagem com alta precisão, permitindo que o corpo as elimine naturalmente.
            </p>
            <div className="hero-buttons">
              <Link to="/projetos" className="btn primary">Os Protocolos da Clinica</Link>
              <Link to="/contato" className="btn secondary">Entrar em Contato</Link>
            </div>
          </div>
          <div className="hero-image">
            <img src={prefl} alt="Profile" />
          </div>
        </div>
      </section>

    
    </div>
  )
}

export default Home
