class LoginPage {
  //Preenche o campo de email no formulário de login
  preencherEmail(email) {
    cy.get('[data-cy="login-email"]').clear().type(email)
  }

  //Clica no botão de login para entrar no sistema
  botaoLogin() {
    cy.get('[data-cy="login-submit"]').click()
  }

  //Realiza o login preenchendo email e senha
  realizarLogin(email, senha) {
    this.preencherEmail(email)
    cy.get('[data-cy="login-password"]').clear().type(senha, { log: false })
    this.botaoLogin()
  }

  //Valida se a mensagem de erro de login está visível
  validarErroLogin(mensagem) {
    cy.get('[data-cy="login-error"]')
      .should('be.visible')
      .and('have.text', mensagem)
    //Valida se o formulário para login está visível
    cy.get('[data-cy="login-form"]').should('be.visible')
    //Valida se a página de visão geral não está visível
    cy.get('[data-cy="page-dashboard"]').should('not.be.visible')
  }

  //Valida se o campo obrigatório está visível e com a mensagem correta
  validarCampoObrigatorio(campo) {
    cy.get(`[data-cy="login-${campo}"]`)
      .should('be.visible')
      .and('have.focus')
      .and('have.value', '')
      .should(([elemento]) => {
        expect(elemento.validity.valueMissing, 'campo obrigatorio vazio').to.be.true
        expect(elemento.validationMessage, 'mensagem nativa de preenchimento').not.to.be.empty
      })

    // Valida se o formulário de login está visível e a página de visão geral não está visível
    cy.get('[data-cy="login-form"]').should('be.visible')
    cy.get('[data-cy="page-dashboard"]').should('not.be.visible')
  }
}

export default new LoginPage()
