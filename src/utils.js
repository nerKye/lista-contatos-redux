// Formata o telefone enquanto a pessoa digita: (11) 98765-4321
export function formataTelefone(valor) {
  const numeros = valor.replace(/\D/g, '').slice(0, 11)
  if (numeros.length <= 2) return numeros.replace(/^(\d{0,2})/, numeros ? '($1' : '')
  if (numeros.length <= 6) return numeros.replace(/^(\d{2})(\d+)/, '($1) $2')
  if (numeros.length <= 10) return numeros.replace(/^(\d{2})(\d{4})(\d+)/, '($1) $2-$3')
  return numeros.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
}

// Devolve um objeto com as mensagens de erro de cada campo
export function validaContato({ nome, email, telefone }) {
  const erros = {}
  if (nome.trim().split(/\s+/).length < 2) erros.nome = 'Informe nome e sobrenome.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) erros.email = 'Informe um e-mail válido.'
  if (telefone.replace(/\D/g, '').length < 10) erros.telefone = 'Informe o telefone com DDD.'
  return erros
}
