import styled, { createGlobalStyle } from 'styled-components'

export const cores = {
  fundo: '#f3f1ec',
  texto: '#23211e',
  textoSuave: '#6b665e',
  borda: '#dedad2',
  principal: '#2f5d50',
  principalEscuro: '#244a3f',
  perigo: '#b3261e',
  branco: '#fff'
}

export const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    background-color: ${cores.fundo};
    color: ${cores.texto};
  }
`

export const Container = styled.main`
  max-width: 720px;
  margin: 0 auto;
  padding: 48px 16px;
`

export const Titulo = styled.h1`
  font-size: 32px;
  margin-bottom: 4px;
`

export const Subtitulo = styled.p`
  color: ${cores.textoSuave};
  margin-bottom: 32px;
`

export const Campo = styled.input`
  width: 100%;
  font: inherit;
  padding: 10px 12px;
  border: 1px solid ${(props) => (props.$erro ? cores.perigo : cores.borda)};
  border-radius: 8px;
  background-color: ${cores.branco};

  &:focus {
    outline: 2px solid ${cores.principal};
    border-color: transparent;
  }
`

export const Botao = styled.button`
  font: inherit;
  font-weight: 600;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  border: 1px solid transparent;
  background-color: ${(props) =>
    props.$variante === 'perigo' ? 'transparent' : props.$variante === 'secundario' ? cores.branco : cores.principal};
  color: ${(props) =>
    props.$variante === 'perigo' ? cores.perigo : props.$variante === 'secundario' ? cores.texto : cores.branco};
  border-color: ${(props) => (props.$variante === 'secundario' ? cores.borda : 'transparent')};

  &:hover {
    background-color: ${(props) =>
      props.$variante === 'perigo' ? '#fbeceb' : props.$variante === 'secundario' ? cores.fundo : cores.principalEscuro};
  }
`
