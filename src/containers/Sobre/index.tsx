import Title from "../../components/Title"
import Paragrafo from "../../components/Paragrafo"
import { GithubSecao } from "./styles"

const Sobre = () => (
  <section>
    <Title fontSize={16}>Sobre mim</Title>
  <Paragrafo tipo="secundario">
    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reprehenderit ab incidunt ut. Ratione molestias dicta amet blanditiis rerum quod perferendis at recusandae dolores, placeat, illum libero ea quaerat alias nobis.
  </Paragrafo>
  <GithubSecao>
    <img src="https://github-readme-stats.vercel.app/api?username=GabrielKayfer&show_icons=true&theme=dracula" alt="Grafico"/>
    <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=GabrielKayfer&layout=compact&langs_count=7&theme=dracula" alt="Grafico"/>
  </GithubSecao>
  </section>
)

export default Sobre
