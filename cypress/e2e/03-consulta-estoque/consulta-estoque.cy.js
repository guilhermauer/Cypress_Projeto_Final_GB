/// <reference types="cypress" />

import loginPage from '../../pages/LoginPage'
import visaoGeralPage from '../../pages/VisaoGeralPage'
import cadastroProdutoPage from '../../pages/CadastroProdutoPage'
import consultaEstoquePage from '../../pages/ConsultaEstoquePage'

// Testes relacionados a consulta de estoque do sistema StockFlow

describe('Consulta Estoque', () => {
  // Antes de cada teste, realiza login e valida se a página de visão geral está visível
  beforeEach(() => {
    cy.fixture('login').then(({ usuarioValido }) => {
      loginPage.realizarLogin(usuarioValido.email, usuarioValido.senha)
      visaoGeralPage.validarPaginaVisivel()
    })
  })

  // Função auxiliar para cadastrar um produto 
  // Só é utilizada dentro dos testes que precisam cadastrar um produto antes de realizar outras ações no estoque
  function cadastrarProduto(produto) {
    cadastroProdutoPage.abrirCadastro()
    cadastroProdutoPage.preencherProduto(produto)
    cadastroProdutoPage.salvarProduto()
    cadastroProdutoPage.validarCadastro()
  }

  // Teste para editar produto do estoque
  it('edita um produto cadastrado e valida os dados atualizados', () => {
    // Realiza o cadastro de um produto válido antes de editá-lo no estoque
    cy.fixture('cadastro-produto').then(({ produtoValido }) => {
      //Chama a função auxiliar para cadastrar o produto antes de editá-lo no estoque
      cadastrarProduto(produtoValido)

      //Consulta o produto no estoque e clica para editar os dados do produto
      consultaEstoquePage.consultarPorSku(produtoValido.sku)
      consultaEstoquePage.validarProduto(produtoValido)
      // Valida se o produto consultado no estoque corresponde ao produto cadastrado
      consultaEstoquePage.botaoEditarProduto()
    })

    //Realiza a edição do produto consultado no estoque
    cy.fixture('consulta-estoque').then(({ produtoEditado }) => {
      cadastroProdutoPage.preencherProduto(produtoEditado)
      cadastroProdutoPage.salvarProduto()
      // Valida se a atualização do produto foi realizada com sucesso
      consultaEstoquePage.validarAtualizacao()

      //Valida se os dados atualizados estão corretos no estoque após a edição
      //Recarrega a página para garantir que os dados atualizados sejam refletidos corretamente no estoque
      cy.reload()
      consultaEstoquePage.consultarPorSku(produtoEditado.sku)
      consultaEstoquePage.validarProduto(produtoEditado)
      //Abre a tela para edição do produto novamente após recarregar a página para garantir que os dados estejam corretos
      consultaEstoquePage.botaoEditarProduto()
      cadastroProdutoPage.validarDadosFormulario(produtoEditado)
    })
  })

  //Testa a exclusão de um produto e valida se ele não aparece mais na consulta
  it('exclui um produto e confirma que nao aparece na consulta', () => {
    //Realiza o cadastro de um produto válido antes de excluí-lo no estoque
    cy.fixture('cadastro-produto').then(({ produtoValido }) => {
      //Chama a função auxiliar para cadastrar o produto antes de excluí-lo no estoque
      cadastrarProduto(produtoValido)

      //Consulta o produto no estoque antes de excluí-lo
      consultaEstoquePage.consultarPorSku(produtoValido.sku)
      consultaEstoquePage.validarProduto(produtoValido)

      //Clica no botão de exclusão do produto exibido no estoque
      consultaEstoquePage.botaoExcluirProduto(produtoValido.nome)
      //Valida se a exclusão do produto foi realizada com sucesso
      consultaEstoquePage.validarExclusao()

      //Recarrega a página para garantir que o produto excluído não apareça mais no estoque
      cy.reload()
      //Consulta novamente o produto pela SKU para garantir que ele não esteja mais no estoque
      consultaEstoquePage.consultarPorSku(produtoValido.sku)
      consultaEstoquePage.validarNenhumProdutoEncontrado()
    })
  })
})
