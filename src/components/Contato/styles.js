import styled from 'styled-components'

import { cores } from '../../styles'

export const Card = styled.li`
  list-style: none;
  background-color: ${cores.branco};
  border: 1px solid ${(props) => (props.$editando ? cores.principal : cores.borda)};
  border-radius: 12px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 16px;

  @media (max-width: 600px) {
    flex-wrap: wrap;
  }
`

export const Avatar = styled.span`
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #dbe7e2;
  color: ${cores.principal};
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const Info = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`

export const Nome = styled.strong`
  font-size: 17px;
`

export const Dado = styled.span`
  color: ${cores.textoSuave};
  font-size: 14px;
  overflow-wrap: anywhere;
`

export const CamposEdicao = styled.div`
  flex: 1;
  display: grid;
  gap: 8px;

  @media (max-width: 600px) {
    flex-basis: 100%;
  }
`

export const Erro = styled.span`
  color: ${cores.perigo};
  font-size: 13px;
`

export const Acoes = styled.div`
  display: flex;
  gap: 8px;

  @media (max-width: 600px) {
    width: 100%;
    justify-content: flex-end;
  }
`
