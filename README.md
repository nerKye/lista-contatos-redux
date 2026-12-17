# Lista de contatos com React e Redux

Exercício do curso Full Stack Designer (EBAC).

Cada contato tem nome completo, e-mail e telefone. Dá para adicionar, editar e remover contatos.

**Ver funcionando:** https://nerkye.github.io/lista-contatos-redux/

## Tecnologias

- React 18 com Vite
- Redux Toolkit e React Redux para guardar os contatos
- Styled Components para toda a estilização

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

- `src/store/reducers/contatos.js`: slice com as ações `adicionar`, `remover` e `editar`
- `src/store/index.js`: configuração da store
- `src/components/Formulario`: formulário de novo contato, com validação
- `src/components/Contato`: card do contato, com modo de edição
- `src/components/ListaContatos`: lista que lê os contatos da store
- `src/styles.js`: estilos globais, cores e componentes compartilhados
- `src/utils.js`: máscara do telefone e validação dos campos
