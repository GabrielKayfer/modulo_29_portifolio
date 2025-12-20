
import Paragrafo from "../Paragrafo"
import Title from "../Title"
import { Card, LinkBotao } from "./styles"

const Projeto = () => (
  <Card>
    <Title>Projeto Lista de </Title>
    <Paragrafo tipo="secundario">Lista de tarefas feitas com VueJs</Paragrafo>
    <LinkBotao>Visualizar</LinkBotao>
  </Card>
)

export default Projeto
