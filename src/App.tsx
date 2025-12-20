
import Sidebar from './containers/Sidebar'
import Projects from './containers/Projects'
import Sobre from './containers/Sobre'
import EstiloGlobal, { Container } from './styles'

function App() {
  return (
    <>
      <EstiloGlobal />
      <Container>
      <Sidebar />
      <main>
        <Sobre />
        <Projects />
      </main>
      </Container>
    </>
  )
}

export default App
