class VisaoGeralPage {
  //Valida se a página de visão geral está visível
  validarPaginaVisivel() {
    cy.get('[data-cy="page-dashboard"]')
      .should('be.visible')
      .find('h2')
      .should('have.text', 'Visão geral')

    // Valida se o item de navegação do dashboard está ativo na tela de visão geral
    cy.get('[data-cy="nav-dashboard"]').should('have.class', 'active')
    // Valida se o formulário de login não está visível
    cy.get('[data-cy="login-form"]').should('not.be.visible')
  }
}

export default new VisaoGeralPage()
