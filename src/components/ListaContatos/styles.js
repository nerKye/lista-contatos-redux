import styled from 'styled-components'

import { cores } from '../../styles'

export const Lista = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const Vazio = styled.p`
  text-align: center;
  color: ${cores.textoSuave};
  padding: 32px;
  border: 1px dashed ${cores.borda};
  border-radius: 12px;
`
