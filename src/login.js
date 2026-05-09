
const usuarios = [
  {
    login: 'julio.lima',
    senha: '123456'
  },
  {
    login: 'aline.benjamim',
    senha: '654321'
  },
  {
    login: 'maria.silva',
    senha: '123654'
  }
];

export function realizarLogin(login, senha) {
    // Laço
    for (let usuario of usuarios) {
        if (usuario.login == login && usuario.senha == senha) {
            return 'Logado com sucesso.';
        }
    }

    return 'Usuário não encontrado.';
}
