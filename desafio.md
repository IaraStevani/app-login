// Preciso de uma função capaz de receber duas entradas: Login e Senha. 
// Ela deverá navegar em um lista pre-existente, com 3 usuários e então retornar o texto “Logado com sucesso.” 
// caso exista um usuário com login e senha iguais aos informados. 
// Caso não exista um usuário com login e senha informados, uma mensagem dizendo “Usuário não encontrado.” deverá ser exibida.


Pensamento computacional:
 1. Decomposição:
 - Verificar vetor de usuários 
 - Verificar credenciais:
    - validas
    - invalidas
 - Realizar login:
    - Caso de sucesso retornar o texto “Logado com sucesso.”
    - Senão retornar erro “Usuário não encontrado.”

2. Abstração:
    2.1. Dados:
    - login, senha, id, nome, endereço, telefone

    2.2. Abstração:
    - id, nome, endereço, telefone

3. Padrões:
    - Realizar login

Pensamento Lógico:
1. Entradas: (O que é informdo)
    - Login e Senha

2. Regras: (Regras quanto ao que foi infromando, não são regras de negocio)
   - Login e senha são alfanumerico

3. Processamento: (Como o computador deve tomar decisões)
    - navegar em um lista pre-existente
    - retornar o texto “Logado com sucesso.”, caso exista um usuário com login e senha iguais aos informados. 
    - Caso não exista um usuário com login e senha informados, uma mensagem dizendo “Usuário não encontrado.” deverá ser exibida.

4. Saída: (O que o computador deve trazer como resposta)
Uma mensagem de texto (string) contendo uma das duas mensagens possíveis: "Logado com sucesso"  ou "Usuário não encontrado."

5. Algoritmo:
    - Percorrer o vetor de usuários (laço/for) para verificar cada item da lista
    - Comparar credenciais do usuário login e senha que foram guardadas no objeto
    - Realizar Login:
        - Caso de sucesso retornar o texto “Logado com sucesso.”
        - Senão retornar erro “Usuário não encontrado.”
