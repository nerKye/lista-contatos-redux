import { useSelector } from 'react-redux'

import Contato from '../Contato'
import * as S from './styles'

const ListaContatos = () => {
  const contatos = useSelector((state) => state.contatos.itens)

  if (!contatos.length) {
    return <S.Vazio>Nenhum contato por aqui. Adicione o primeiro pelo formulário acima.</S.Vazio>
  }

  return (
    <S.Lista>
      {contatos.map((contato) => (
        <Contato key={contato.id} contato={contato} />
      ))}
    </S.Lista>
  )
}

export default ListaContatos
