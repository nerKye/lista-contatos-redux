import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  itens: [
    { id: 1, nome: 'Ana Beatriz Souza', email: 'ana.souza@exemplo.com', telefone: '(11) 98765-4321' },
    { id: 2, nome: 'Carlos Eduardo Lima', email: 'carlos.lima@exemplo.com', telefone: '(21) 99876-5432' },
    { id: 3, nome: 'Juliana Martins', email: 'ju.martins@exemplo.com', telefone: '(31) 3456-7890' }
  ]
}

const contatosSlice = createSlice({
  name: 'contatos',
  initialState,
  reducers: {
    adicionar: (state, action) => {
      const ultimoId = state.itens.length ? state.itens[state.itens.length - 1].id : 0
      state.itens.push({ id: ultimoId + 1, ...action.payload })
    },
    remover: (state, action) => {
      state.itens = state.itens.filter((contato) => contato.id !== action.payload)
    },
    editar: (state, action) => {
      const indice = state.itens.findIndex((contato) => contato.id === action.payload.id)
      if (indice >= 0) state.itens[indice] = action.payload
    }
  }
})

export const { adicionar, remover, editar } = contatosSlice.actions
export default contatosSlice.reducer
