import styled from 'styled-components'

import { cores } from '../../styles'

export const Form = styled.form`
  background-color: ${cores.branco};
  border: 1px solid ${cores.borda};
  border-radius: 12px;
  padding: 24px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 32px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

export const TituloForm = styled.h2`
  grid-column: 1 / -1;
  font-size: 18px;
`

export const Grupo = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  grid-column: ${(props) => (props.$inteiro ? '1 / -1' : 'auto')};
`

export const Erro = styled.span`
  color: ${cores.perigo};
  font-size: 13px;
  font-weight: 400;
`

export const Acoes = styled.div`
  grid-column: 1 / -1;
  display: flex;
  justify-content: flex-end;
`
