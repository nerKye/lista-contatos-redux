import { useState } from 'react'
import { useDispatch } from 'react-redux'

import { editar, remover } from '../../store/reducers/contatos'
import { formataTelefone, validaContato } from '../../utils'
import { Botao, Campo } from '../../styles'
import * as S from './styles'

const iniciais = (nome) =>
  nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join('')

const Contato = ({ contato }) => {
  const dispatch = useDispatch()
  const [editando, setEditando] = useState(false)
  const [dados, setDados] = useState(contato)
  const [erros, setErros] = useState({})

  const altera = (campo, valor) => {
    setDados({ ...dados, [campo]: valor })
    setErros({ ...erros, [campo]: undefined })
  }

  const salvar = () => {
    const encontrados = validaContato(dados)
    setErros(encontrados)
    if (Object.keys(encontrados).length) return

    dispatch(editar({ ...dados, nome: dados.nome.trim(), email: dados.email.trim() }))
    setEditando(false)
  }

  const cancelar = () => {
    setDados(contato)
    setErros({})
    setEditando(false)
  }

  if (editando) {
    return (
      <S.Card $editando>
        <S.CamposEdicao>
          <Campo value={dados.nome} onChange={(e) => altera('nome', e.target.value)} aria-label="Nome completo" $erro={erros.nome} />
          {erros.nome && <S.Erro>{erros.nome}</S.Erro>}
          <Campo type="email" value={dados.email} onChange={(e) => altera('email', e.target.value)} aria-label="E-mail" $erro={erros.email} />
          {erros.email && <S.Erro>{erros.email}</S.Erro>}
          <Campo type="tel" value={dados.telefone} onChange={(e) => altera('telefone', formataTelefone(e.target.value))} aria-label="Telefone" $erro={erros.telefone} />
          {erros.telefone && <S.Erro>{erros.telefone}</S.Erro>}
        </S.CamposEdicao>
        <S.Acoes>
          <Botao type="button" onClick={salvar}>Salvar</Botao>
          <Botao type="button" $variante="secundario" onClick={cancelar}>Cancelar</Botao>
        </S.Acoes>
      </S.Card>
    )
  }

  return (
    <S.Card>
      <S.Avatar aria-hidden="true">{iniciais(contato.nome)}</S.Avatar>
      <S.Info>
        <S.Nome>{contato.nome}</S.Nome>
        <S.Dado>{contato.email}</S.Dado>
        <S.Dado>{contato.telefone}</S.Dado>
      </S.Info>
      <S.Acoes>
        <Botao type="button" $variante="secundario" onClick={() => setEditando(true)}>Editar</Botao>
        <Botao type="button" $variante="perigo" onClick={() => dispatch(remover(contato.id))}>Remover</Botao>
      </S.Acoes>
    </S.Card>
  )
}

export default Contato
