import "./Sobre.css"

export const Sobre = ({categoria}) => {

    return(
        <div id={categoria}>
        <div id="resumo">
            <h2>Sobre mim</h2>

            <p>
                Meu Nome é Fulano e eu estudo desenvolvimento web desde janeiro de 2024. Comecei meus estudos em HTML/CSS e hoje tenho
                conhecimento de diversas tecnologias. <br/><br/>
                Meu Nome é Fulano e eu estudo desenvolvimento web desde janeiro de 2024. Comecei meus estudos em HTML/CSS e hoje tenho
                conhecimento de diversas tecnologias.
            </p>

        </div>

        <div id="meus-conhecimentos">
            <h2>Meus conhecimentos</h2>
            <ul>
                <li>HTML</li>
                <li>CSS</li>
                <li>Javascript</li>
                <li>ReactJS</li>
            </ul>
        </div>

        </div>
        
    )
}