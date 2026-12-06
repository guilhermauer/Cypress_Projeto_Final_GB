# Cypress_Projeto_Final_GB
Treinamento de Cypress

## Suites de testes

- `cypress/e2e/01-login/login.cy.js`: suite da tela de login.
- `cypress/e2e/02-cadastro-produto/cadastro-produto.cy.js`: suite de cadastro de produto.
- `cypress/e2e/03-consulta-estoque/consulta-estoque.cy.js`: suite de consulta de estoque.

Os prefixos numericos mantem Login primeiro na ordenacao por nome.

O Cypress descobre automaticamente os arquivos `.cy.js` dessas pastas, e o `beforeEach` global continua sendo aplicado a todas as suites.

## Page Objects e fixtures

- `cypress/pages/LoginPage.js`: preenchimento, envio e validacao de erro do login.
- `cypress/pages/VisaoGeralPage.js`: validacao da tela exibida após o login.
- `cypress/pages/CadastroProdutoPage.js`: cadastro e validacao dos dados do produto.
- `cypress/pages/ConsultaEstoquePage.js`: consulta, edicao e exclusao de produtos.
- `cypress/fixtures/login.json`: massas de dados de login valido e invalido e mensagem esperada.
- `cypress/fixtures/cadastro-produto.json`: massas de dados do produto valido e da tentativa com SKU duplicado.
- `cypress/fixtures/consulta-estoque.json`: massas de dados do produto editado.

O primeiro teste de Login carrega a fixture com `cy.fixture('login')` e usa
os Page Objects com seletores `data-cy`. O sucesso é validado pela Visao Geral
visivel com o titulo correto, menu ativo e formulario de login oculto.
Os tres cenarios negativos cobrem senha incorreta, email incorreto e ambos
incorretos. Cada um valida a mensagem exata no formulario, a permanencia na
tela de login e a Visao Geral oculta.
O cenario de campos obrigatorios tenta entrar com ambos vazios e valida
o email; depois preenche `teste@test.com` pela fixture e valida a senha vazia.
As assertions verificam foco, valor vazio, `validity.valueMissing` e
`validationMessage` preenchida, sem depender do idioma do navegador.
Os dados dessa fixture sao exclusivos da aplicacao local de demonstracao;

Os `beforeEach` das suites de cadastro e consulta de estoque realizam login e
validam a Visao Geral antes de cada cenario, depois do `beforeEach` global que
abre a pagina inicial para login.
O teste de cadastro abre Novo produto pelo menu e preenche todos
os campos usando a fixture. Apos salvar, valida a mensagem de sucesso, recarrega
a pagina e confere os dados exibidos na consulta de estoque, sem editar.
Outro cenario verifica sequencialmente os seis campos obrigatorios vazios e
confirma que o produto nao foi cadastrado. Ele valida o texto nativo em
portugues: "Preencha este campo." nos campos de texto e numero e "Selecione um
item da lista." na categoria. Essas mensagens dependem do idioma do navegador.
O cenario de SKU duplicado cadastra e consulta um produto, tenta cadastrar outro
com o mesmo SKU e verifica a mensagem de erro e o estoque apos recarregar.

O cenario de edicao cadastra seu proprio produto (através de uma função), altera todos os campos e confere a atualizacao apos recarregar, inclusive fornecedor e localizacao no formulario de edicao, pois esses dados nao aparecem na tabela de estoque.
O cenario de exclusao cadastra seu proprio produto (através de uma função), confirma a exclusao e pesquisa o SKU apos recarregar para verificar que ele nao aparece no estoque.
Os dois cenarios chamam uma funcao local de cadastro quando necessario; ela
nao e executada automaticamente pelo `beforeEach`, pois podem ter cenários posteriormente que não precisem cadastrar um produto.

`OBSERVAÇÃO`: TODOS os testes foram feitos de forma independente, então pode executar qualquer teste apartado que não depende do anterior para rodar.

## Executar os testes

O site de testes fica em `app/index.html`. Essa é uma cópia do HTML original e já está incorporado ao projeto, pois não terá uma alteração nele ai já foi carregado assim;

Para testar um html externo, tem que configurar o endereço no arquivo `cypress.config.js`, com isso remove também a inicialização do servidor local desse arquivo.

No terminal, instale as dependencias:

```powershell
npm.cmd install
```

Para abrir a interface do Cypress:

```powershell
npm.cmd run cy:open
```

Para executar os testes sem abrir a interface:

```powershell
npm.cmd test
```

O proprio Cypress inicia o servidor em `http://127.0.0.1:8080` pelo
`setupNodeEvents` de `cypress.config.js`, antes de executar os testes.
Isso tambem funciona ao abrir diretamente com `npx.cmd cypress open`.
Na interface, o servidor permanece disponivel para repetir os testes.
Ao encerrar a execucao ou o processo do Cypress, o servidor e encerrado.
A porta 8080 precisa estar livre; nao execute `npm.cmd start` em paralelo.
Depois de atualizar essa configuracao, feche e reabra o Cypress.

O `baseUrl` em `cypress.config.js` define o endereco padrao. O `beforeEach`
global em `cypress/support/e2e.js` executa `cy.visit('/')` antes de cada teste
de todos os arquivos E2E; nao é necessario repetir essa chamada nos testes.
O isolamento padrao do Cypress limpa cookies e armazenamento entre testes.
Esse hook abre a pagina, mas nao realiza login.

Para iniciar somente o site, sem Cypress, use `npm.cmd start`.
No PowerShell, `npm.cmd` evita o bloqueio de execucao de `npm.ps1`.
