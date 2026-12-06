/// <reference types="cypress" />

import loginPage from '../../pages/LoginPage'
import visaoGeralPage from '../../pages/VisaoGeralPage'

// Testes relacionados ao login do sistema StockFlow

//Login com credenciais válidas
describe('Login', () => {
  it('realiza login valido e exibe a Visao Geral', () => {
    cy.fixture('login').then(({ usuarioValido }) => {
      loginPage.realizarLogin(usuarioValido.email, usuarioValido.senha)
      // Valida se a página de visão geral está visível após o login bem-sucedido
      visaoGeralPage.validarPaginaVisivel()
    })
  })

  //Login com email correto e senha incorreta
  it('realiza login com email correto e senha incorreta', () => {
    cy.fixture('login').then(({ usuarioSenhaIncorreta, mensagemErroLogin }) => {
      loginPage.realizarLogin(usuarioSenhaIncorreta.email, usuarioSenhaIncorreta.senha)
      // Valida se a mensagem de erro de login é exibida corretamente
      loginPage.validarErroLogin(mensagemErroLogin)
    })
  })

  //Login com email incorreto e senha correta
  it('realiza login com email incorreto e senha correta', () => {
    cy.fixture('login').then(({ usuarioEmailIncorreto, mensagemErroLogin }) => {
      loginPage.realizarLogin(usuarioEmailIncorreto.email, usuarioEmailIncorreto.senha)
      // Valida se a mensagem de erro de login é exibida corretamente
      loginPage.validarErroLogin(mensagemErroLogin)
    })
  })

  //Login com email e senha incorretos
  it('realiza login com email e senha incorretos', () => {
    cy.fixture('login').then(({ usuarioEmailESenhaIncorretos, mensagemErroLogin }) => {
      loginPage.realizarLogin(usuarioEmailESenhaIncorretos.email, usuarioEmailESenhaIncorretos.senha)
      // Valida se a mensagem de erro de login é exibida corretamente
      loginPage.validarErroLogin(mensagemErroLogin)
    })
  })

  //Login com email e senha vazios
  it('valida o preenchimento obrigatorio do email e da senha', () => {
    cy.fixture('login').then(({ emailParaValidarSenhaObrigatoria }) => {
      // Tenta realizar login sem preencher email e senha
      loginPage.botaoLogin()
      // Valida se o campo de email é obrigatório
      loginPage.validarCampoObrigatorio('email')

      // Preenche apenas o email e tenta realizar login
      loginPage.preencherEmail(emailParaValidarSenhaObrigatoria)
      loginPage.botaoLogin()
      // Valida se o campo de senha é obrigatório
      loginPage.validarCampoObrigatorio('password')
    })
  })
})