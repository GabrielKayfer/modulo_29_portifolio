import Avatar from "../../components/Avatar"
import Paragrafo from "../../components/Paragrafo"
import Title from "../../components/Title"

import { Descricao, BotaoTema, SideBarContainer } from "./styles"

const Sidebar = () => (
  <aside>
    <SideBarContainer>
    <Avatar />
    <Title fontSize={20}>Gabriel Kayfer</Title>
    <Paragrafo tipo="secundario" fontSize={16}>GabrielKayfer</Paragrafo>
    <Descricao tipo="principal" fontSize={12}>
      Desenvolver Front-end
    </Descricao>
    <BotaoTema>Trocar tema</BotaoTema>
    </SideBarContainer>
  </aside>
)

export default Sidebar
