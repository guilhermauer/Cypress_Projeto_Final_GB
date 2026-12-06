class ConsultaEstoquePage {
  //Consulta um produto no estoque pelo SKU
  consultarPorSku(sku) {
    cy.get('[data-cy="nav-inventory"]').click()
    cy.get('[data-cy="inventory-search"]').clear().type(sku)
  }
  
  //Valida se o produto exibido no estoque corresponde aos dados fornecidos
  validarProduto(produto) {
    cy.get('[data-cy="product-row"]').should('have.length', 1)
      .within(() => {
        cy.get('td').eq(0).should('contain.text', produto.nome)
          .and('contain.text', produto.sku)
        cy.get('td').eq(1).should('have.text', produto.categoria)
        cy.get('td').eq(2).should('have.text', produto.quantidade)
        cy.get('td').eq(3).should('have.text', produto.estoqueMinimo)
        cy.get('td').eq(4).should('have.text',
          Number(produto.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }))
        cy.get('td').eq(5).should('contain.text', 'Disponível')
      })
  }

  //Clica no botão de edição do produto exibido no estoque
  botaoEditarProduto() {
    cy.get('[data-cy="product-row"]').should('have.length', 1)
      .find('[data-cy="edit-product"]').click()
  }

  //Valida se nenhum produto foi encontrado no estoque
  validarNenhumProdutoEncontrado() {
    cy.get('[data-cy="inventory-empty"]').should('be.visible')
  }

  //Valida a mensagem de atualização do produto no estoque
  validarAtualizacao() {
    cy.get('[data-cy="toast"]')
      .should('be.visible')
      .and('have.text', 'Produto atualizado com sucesso!')
  }

  //Clica no botão de exclusão do produto exibido no estoque 
  //e confirma a exclusão
  botaoExcluirProduto(nome) {
    cy.once('window:confirm', (mensagem) => {
      expect(mensagem).to.equal(`Deseja excluir o produto "${nome}"?`)
      return true
    })
    cy.get('[data-cy="product-row"]').should('have.length', 1)
      .find('[data-cy="delete-product"]').click()
  }

  //Valida a mensagem de exclusão do produto no estoque
  validarExclusao() {
    cy.get('[data-cy="toast"]')
      .should('be.visible')
      .and('have.text', 'Produto excluído.')
  }
}

export default new ConsultaEstoquePage()
