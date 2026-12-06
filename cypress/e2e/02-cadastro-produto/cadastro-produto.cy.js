/// <reference types="cypress" />

import loginPage from '../../pages/LoginPage'
import visaoGeralPage from '../../pages/VisaoGeralPage'
import cadastroProdutoPage from '../../pages/CadastroProdutoPage'
import consultaEstoquePage from '../../pages/ConsultaEstoquePage'

// Testes relacionados ao cadastro de produtos do sistema StockFlow

describe('Cadastro de Produto', () => {
  // Antes de cada teste, realiza login e valida se a página de visão geral está visível
  beforeEach(() => {
    cy.fixture('login').then(({ usuarioValido }) => {
      loginPage.realizarLogin(usuarioValido.email, usuarioValido.senha)
      visaoGeralPage.validarPaginaVisivel()
    })
  })

  // Teste de cadastro de produto com todos os dados válidos
  it('cadastra um produto com todos os dados validos', () => {
    // Preenche e salva o produto com dados válidos
    cy.fixture('cadastro-produto').then(({ produtoValido }) => {
      cadastroProdutoPage.abrirCadastro()
      cadastroProdutoPage.preencherProduto(produtoValido)
      cadastroProdutoPage.salvarProduto()
      // Valida se o produto foi cadastrado corretamente
      cadastroProdutoPage.validarCadastro()
      cy.reload()
      // Consulta o produto no estoque por SKU
      consultaEstoquePage.consultarPorSku(produtoValido.sku)
      // Valida se o produto consultado no estoque corresponde ao produto cadastrado
      consultaEstoquePage.validarProduto(produtoValido)
    })
  })
  
  // Teste de cadastro de produto com campos obrigatórios vazios
  it('cadastra produto com campos obrigatorios vazios', () => {
    // Abre o formulário de cadastro de produto
    cy.fixture('cadastro-produto').then(({ produtoValido }) => {
      cadastroProdutoPage.abrirCadastro()
      // Tenta salvar o produto sem preencher os campos obrigatórios
      // Valida a mensagem de campo obrigatório para cada campo não preenchido
      // Vai preenchendo cada campo obrigatório por vez e validando a mensagem de erro correspondente
      const campos = [
        { campo: 'name', valor: produtoValido.nome, mensagem: 'Preencha este campo.' },
        { campo: 'sku', valor: produtoValido.sku, mensagem: 'Preencha este campo.' },
        { campo: 'category', valor: produtoValido.categoria, mensagem: 'Selecione um item da lista.' },
        { campo: 'quantity', valor: produtoValido.quantidade, mensagem: 'Preencha este campo.' },
        { campo: 'minimum', valor: produtoValido.estoqueMinimo, mensagem: 'Preencha este campo.' },
        { campo: 'price', mensagem: 'Preencha este campo.' }
      ]
      // Itera sobre cada campo obrigatório e valida a mensagem de erro correspondente
      campos.forEach(({ campo, valor, mensagem }) => {
        cadastroProdutoPage.salvarProduto()
        cadastroProdutoPage.validarCampoObrigatorio(campo, mensagem)
        if (valor !== undefined) {
          cadastroProdutoPage.preencherCampo(campo, valor)
        }
      })
      // Após não preencher o último campo obrigatório,
      // tenta salvar novamente para garantir que o produto não seja cadastrado 
      // com dados incompletos e é consultado no estoque para garantir que
      // o produto não foi cadastrado nele
      consultaEstoquePage.consultarPorSku(produtoValido.sku)
      // Valida se nenhum produto foi encontrado no estoque após tentar cadastrar com campos obrigatórios vazios
      consultaEstoquePage.validarNenhumProdutoEncontrado()
    })
  })

  // Teste para cadastrar um novo produto com SKU já existente no cadastro
  it('cadastra novo produto com SKU ja cadastrada', () => {
    //Teste para cadastrar um novo produto com SKU já existente no cadastro
    cy.fixture('cadastro-produto').then(({ produtoValido, produtoSkuDuplicado }) => {
      //Realiza o cadastro de um produto válido
      cadastroProdutoPage.abrirCadastro()
      cadastroProdutoPage.preencherProduto(produtoValido)
      cadastroProdutoPage.salvarProduto()
      // Valida se o produto foi cadastrado corretamente
      cadastroProdutoPage.validarCadastro()
      
      //Consulta o estoque para validar que o produto foi cadastrado corretamente
      consultaEstoquePage.consultarPorSku(produtoValido.sku)
      consultaEstoquePage.validarProduto(produtoValido)

      //Tenta cadastrar um novo produto com SKU já existente no cadastro
      //Aqui ele pega o SKU (produtoValido) do produto já cadastrado 
      //para tentar cadastrar outro produto com o mesmo SKU
      cadastroProdutoPage.abrirCadastro()
      cadastroProdutoPage.preencherProduto({ ...produtoSkuDuplicado, sku: produtoValido.sku })
      cadastroProdutoPage.salvarProduto()
      // Valida se a mensagem de erro de SKU duplicado foi exibida corretamente
      cadastroProdutoPage.validarSkuDuplicado()

      //Após tentar cadastrar o produto com SKU duplicado, 
      //recarrega a página e valida o estoque novamente para garantir que o produto 
      //duplicado não foi cadastrado
      cy.reload()
      consultaEstoquePage.consultarPorSku(produtoValido.sku)
      consultaEstoquePage.validarProduto(produtoValido)
      consultaEstoquePage.consultarPorSku(produtoSkuDuplicado.nome)
      // Valida se nenhum produto foi encontrado no estoque para o produto com SKU duplicado
      consultaEstoquePage.validarNenhumProdutoEncontrado()
    })
  })
})
