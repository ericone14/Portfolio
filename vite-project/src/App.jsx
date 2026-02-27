import ImagemDev from "./imagens/pessoa.png"
import IconeGitHub from "./imagens/github.png"
import IconeLinkedin from "./imagens/linkdin.png"

function App() {
  
  return (
    <main>
      <section>
        <p>
          Olá! Seja bem-vindo(a) ao meu portfólio.
        </p>

        <p>
          Meu nome é <span>Fulano</span> e eu sou desenvolvedor web
        </p>

        <div id="redes-sociais">
          <a href="#">
            <img src={IconeGitHub} alt="" srcset="" />
          </a>

          <a href="#">
            <img src={IconeLinkedin} alt="" srcset="" />
          </a>

        </div>

        <a href="#sobreMim">
          <button>Conheça mais sobre mim</button>
        </a>

      </section>

      <section>
        <img id="imagemDev" src={ImagemDev} />
      </section>

    </main> 
  )
}

export default App
