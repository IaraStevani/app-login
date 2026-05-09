import { realizarLogin } from '../src/login.js';
import assert from 'node:assert';

describe('Testes do Módulo de Login', () => {
    describe('Testes da Função realizarLogin', () => {
        it('Deve retornar "Logado com sucesso." quando o usuário com login e senha fornecida for encontrado', function() {
            // Act
            const resultado = realizarLogin('julio.lima', '123456');

            // Assert
            assert.equal(resultado, 'Logado com sucesso.');
        });

        it('Deve retornar "Usuário não encontrado." quando o usuário com login e senha fornecida não for encontrado', function() {
            // Act
            const resultado = realizarLogin('jose.alves', '654321');

            // Assert
            assert.equal(resultado, 'Usuário não encontrado.');
        });

        it('Deve retornar "Usuário não encontrado." quando o usuário com login válido e senha fornecida foi inválida', function() {
            // Act
            const resultado = realizarLogin('julio.lima', '654321');

            // Assert
            assert.equal(resultado, 'Usuário não encontrado.');
        });
    });
});


//Tecnica de teste utilizada: Modified Condition/Decision Coverage (MC/DC)
//Cobertura de Condição/Decisão Modificada (MC/DC)
//Mapeia 4 testes:
//1. Login e senha corretos -> Logado com sucesso.
//2. Login e senha incorretos -> Usuário não encontrado.
//3. Login correto e senha incorreta -> Usuário não encontrado.
//4. Login incorreto e senha correta -> Usuário não encontrado.
//Porem o 4º teste não seria necessario, pois caso a primeira condição for falsa, a segunda condição não é avaliada.