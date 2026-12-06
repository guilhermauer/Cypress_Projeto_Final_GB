class CadastroProdutoPage {
  // Abre o formulário de cadastro de produto
  abrirCadastro() {
    cy.get('[data-cy="nav-new-product"]').click()
    cy.get('[data-cy="product-form-title"]')
      .should('be.visible')
      .and('have.text', 'Cadastro de produto')
  }
  
  // Preenche o formulário de cadastro de produto com os dados fornecidos
  preencherProduto(produto) {
    cy.get('[data-cy="product-name"]').clear().type(produto.nome)
    cy.get('[data-cy="product-sku"]').clear().type(produto.sku)
    cy.get('[data-cy="product-category"]').select(produto.categoria)
    cy.get('[data-cy="product-supplier"]').clear().type(produto.fornecedor)
    cy.get('[data-cy="product-quantity"]').clear().type(produto.quantidade)
    cy.get('[data-cy="product-minimum"]').clear().type(produto.estoqueMinimo)
    cy.get('[data-cy="product-price"]').clear().type(produto.preco)
    cy.get('[data-cy="product-location"]').clear().type(produto.localizacao)
  }
  // Salva o produto preenchido no formulário
  salvarProduto() {
    cy.get('[data-cy="product-save"]').click()
  }

  // Valida se o produto foi cadastrado com sucesso e se a mensagem de confirmação é exibida corretamente
  validarCadastro() {
    cy.get('[data-cy="toast"]')
      .should('be.visible')
      .and('have.text', 'Produto cadastrado com sucesso!')
  }

  // Valida se apresenta a mensagem de SKU duplicado no formulário
  validarSkuDuplicado() {
    cy.get('[data-cy="product-form"]').should('be.visible')
    cy.get('[data-cy="product-feedback"]')
      .should('be.visible')
      .and('have.text', 'Já existe um produto cadastrado com este SKU.')
  }

  // Valida se os dados do produto no GRID estão corretos
  // com base nos dados de produto fornecidos na inclusão
  validarDadosFormulario(produto) {
    cy.get('[data-cy="product-form-title"]').should('be.visible')
      .and('have.text', 'Editar produto')
    cy.get('[data-cy="product-name"]').should('have.value', produto.nome)
    cy.get('[data-cy="product-sku"]').should('have.value', produto.sku)
    cy.get('[data-cy="product-category"]').should('have.value', produto.categoria)
    cy.get('[data-cy="product-supplier"]').should('have.value', produto.fornecedor)
    cy.get('[data-cy="product-quantity"]').should('have.value', produto.quantidade)
    cy.get('[data-cy="product-minimum"]').should('have.value', produto.estoqueMinimo)
    cy.get('[data-cy="product-price"]').should(($campo) => {
      expect($campo[0].valueAsNumber).to.equal(Number(produto.preco))
    })
    cy.get('[data-cy="product-location"]').should('have.value', produto.localizacao)
  }

  // Valida se apresenta a mensagem de campo obrigatório no formulário em cada campo não preenchido
  validarCampoObrigatorio(campo, mensagem) {
    cy.get(`[data-cy="product-${campo}"]`)
      .should('be.visible')
      .and('have.focus')
      .and('have.value', '')
      .should(([elemento]) => {
        expect(elemento.validity.valueMissing, 'campo obrigatorio vazio').to.be.true
        expect(elemento.validationMessage, 'mensagem nativa').to.equal(mensagem)
      })
    cy.get('[data-cy="product-form"]').should('be.visible')
  }

  // Preenche um campo específico no formulário de produto com o valor fornecido
  // campo: nome do campo a ser preenchido
  // valor: valor a ser inserido no campo
  preencherCampo(campo, valor) {
    if (campo === 'category') {
      cy.get('[data-cy="product-category"]').select(valor)
    } else {
      cy.get(`[data-cy="product-${campo}"]`).clear().type(valor)
    }
  }
}

export default new CadastroProdutoPage()
