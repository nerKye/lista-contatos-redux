import { useSelector } from 'react-redux'

import Formulario from './components/Formulario'
import ListaContatos from './components/ListaContatos'
import { Container, EstiloGlobal, Subtitulo, Titulo } from './styles'

function App() {
  const total = useSelector((state) => state.contatos.itens.length)

  return (
    <>
      <EstiloGlobal />
      <Container>
        <Titulo>Lista de contatos</Titulo>
        <Subtitulo>
          {total === 1 ? '1 contato salvo' : `${total} contatos salvos`}
        </Subtitulo>
        <Formulario />
        <ListaContatos />
      </Container>
    </>
  )
}

export default App
