import { useState } from 'react'
import { useDispatch } from 'react-redux'

import { adicionar } from '../../store/reducers/contatos'
import { formataTelefone, validaContato } from '../../utils'
import { Botao, Campo } from '../../styles'
import * as S from './styles'

const vazio = { nome: '', email: '', telefone: '' }

const Formulario = () => {
  const dispatch = useDispatch()
  const [dados, setDados] = useState(vazio)
  const [erros, setErros] = useState({})

  const altera = (campo, valor) => {
    setDados({ ...dados, [campo]: valor })
    setErros({ ...erros, [campo]: undefined })
  }

  const enviar = (e) => {
    e.preventDefault()
    const encontrados = validaContato(dados)
    setErros(encontrados)
    if (Object.keys(encontrados).length) return

    dispatch(
      adicionar({
        nome: dados.nome.trim(),
        email: dados.email.trim(),
        telefone: dados.telefone
      })
    )
    setDados(vazio)
  }

  return (
    <S.Form onSubmit={enviar} noValidate>
      <S.TituloForm>Novo contato</S.TituloForm>
      <S.Grupo $inteiro>
        Nome completo
        <Campo
          value={dados.nome}
          onChange={(e) => altera('nome', e.target.value)}
          placeholder="Ex.: Maria da Silva"
          $erro={erros.nome}
        />
        {erros.nome && <S.Erro>{erros.nome}</S.Erro>}
      </S.Grupo>
      <S.Grupo>
        E-mail
        <Campo
          type="email"
          value={dados.email}
          onChange={(e) => altera('email', e.target.value)}
          placeholder="maria@exemplo.com"
          $erro={erros.email}
        />
        {erros.email && <S.Erro>{erros.email}</S.Erro>}
      </S.Grupo>
      <S.Grupo>
        Telefone
        <Campo
          type="tel"
          value={dados.telefone}
          onChange={(e) => altera('telefone', formataTelefone(e.target.value))}
          placeholder="(11) 98765-4321"
          $erro={erros.telefone}
        />
        {erros.telefone && <S.Erro>{erros.telefone}</S.Erro>}
      </S.Grupo>
      <S.Acoes>
        <Botao type="submit">Adicionar contato</Botao>
      </S.Acoes>
    </S.Form>
  )
}

export default Formulario
