# Plano de Testes End-to-End - SauceDemo

## Application Overview

Plano E2E abrangente para validar login, catálogo, carrinho, checkout, navegação, estados especiais dos usuários e tratamento de erros no site SauceDemo.

## Test Scenarios

### 1. Autenticacao

**Seed:** ``

#### 1.1. Login valido com standard_user

**File:** `tests/auth.spec.ts`

**Steps:**
  1. Acesse https://www.saucedemo.com/ em estado inicial não autenticado.
    - expect: A página exibe o formulário de login com os campos Username, Password e o botão Login.
    - expect: A página apresenta a lista de usuários aceitos e a senha informada.
  2. Informe standard_user no campo Username e secret_sauce no campo Password.
    - expect: Os campos exibem os valores digitados sem erro de validação.
  3. Clique em Login.
    - expect: A navegação muda para /inventory.html.
    - expect: O cabeçalho Swag Labs e o título Products são exibidos.
    - expect: Os seis produtos e suas opções Add to cart estão disponíveis.
    - expect: O carrinho inicia vazio.

#### 1.2. Login com credenciais vazias

**File:** `tests/auth.spec.ts`

**Steps:**
  1. Acesse a página de login sem preencher nenhum campo.
    - expect: Nenhuma sessão autenticada é criada.
    - expect: A página continua em /.
  2. Clique em Login.
    - expect: É exibido o alerta Error: Username is required.
    - expect: A URL continua sendo a página de login.
    - expect: Nenhum inventário é exibido.

#### 1.3. Login com usuario bloqueado

**File:** `tests/auth.spec.ts`

**Steps:**
  1. Acesse a página de login.
    - expect: Os campos estão vazios e o formulário está visível.
  2. Informe locked_out_user como Username e secret_sauce como Password.
    - expect: Os valores são preenchidos nos campos correspondentes.
  3. Clique em Login.
    - expect: É exibida a mensagem Epic sadface: Sorry, this user has been locked out.
    - expect: A URL permanece em /.
    - expect: Nenhum conteúdo de inventário é mostrado.

#### 1.4. Login com senha incorreta

**File:** `tests/auth.spec.ts`

**Steps:**
  1. Informe standard_user no campo Username e uma senha inválida no campo Password.
    - expect: Os campos são preenchidos.
  2. Clique em Login.
    - expect: É exibida a mensagem Epic sadface: Username and password do not match any user in this service.
    - expect: Não há navegação para o inventário.

#### 1.5. Logout do usuario autenticado

**File:** `tests/auth.spec.ts`

**Steps:**
  1. Autentique-se com standard_user e secret_sauce.
    - expect: O inventário é exibido.
  2. Clique em Open Menu.
    - expect: O menu lateral é aberto.
    - expect: São exibidas as opções All Items, About, Logout e Reset App State.
  3. Clique em Logout.
    - expect: A página retorna para a tela de login.
    - expect: A sessão autenticada é encerrada.
    - expect: Os campos de login ficam vazios.

### 2. Catalogo e produtos

**Seed:** ``

#### 2.1. Ordenacao por nome crescente

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Autentique-se com standard_user.
    - expect: A página /inventory.html é carregada com seis produtos.
  2. Confirme o valor inicial do seletor Sort products.
    - expect: Name (A to Z) está selecionado e os produtos aparecem em ordem alfabética crescente.
  3. Selecione Name (Z to A).
    - expect: A lista é reordenada alfabeticamente em ordem decrescente.

#### 2.2. Ordenacao por preco

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Autentique-se e selecione Price (low to high).
    - expect: Os produtos são exibidos do menor para o maior preço.
    - expect: O primeiro item é Sauce Labs Onesie ($7.99).
  2. Selecione Price (high to low).
    - expect: Os produtos são exibidos do maior para o menor preço.
    - expect: O primeiro item é Sauce Labs Fleece Jacket ($49.99).

#### 2.3. Visualizar detalhes de um produto

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Autentique-se e clique no nome ou na imagem de Sauce Labs Backpack.
    - expect: A URL muda para uma página de detalhes.
    - expect: O título, nome, descrição e preço $29.99 do Backpack são exibidos.
    - expect: O botão Add to cart está disponível.
  2. Clique em Back to products.
    - expect: A página retorna ao catálogo /inventory.html.
    - expect: O estado da lista e do carrinho é preservado.

#### 2.4. Adicionar e remover produto no catalogo

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Na página de produtos, clique em Add to cart do Sauce Labs Backpack.
    - expect: O botão muda para Remove.
    - expect: O contador do carrinho passa de vazio para 1.
  2. Clique em Remove.
    - expect: O botão volta para Add to cart.
    - expect: O contador do carrinho fica vazio.
    - expect: Nenhum produto permanece selecionado.

### 3. Carrinho

**Seed:** ``

#### 3.1. Carrinho com um produto

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Autentique-se com standard_user.
    - expect: O carrinho está vazio.
  2. Adicione Sauce Labs Backpack ao carrinho.
    - expect: O ícone do carrinho mostra 1 item.
    - expect: O botão de ação do produto muda para Remove.
  3. Abra o carrinho pelo ícone.
    - expect: A URL muda para /cart.html.
    - expect: A página Your Cart mostra o Backpack com quantidade 1 e preço $29.99.
    - expect: Os botões Continue Shopping e Checkout estão disponíveis.

#### 3.2. Remover produto no carrinho

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Com Sauce Labs Backpack no carrinho, abra o carrinho.
    - expect: O produto é listado.
  2. Clique em Remove.
    - expect: O produto deixa de ser listado.
    - expect: O carrinho mostra estado vazio sem contador numérico.
    - expect: Os botões Continue Shopping e Checkout permanecem disponíveis conforme a implementação atual.

#### 3.3. Continuar comprando preserva itens

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Adicione dois produtos ao carrinho e abra-o.
    - expect: Ambos os produtos são exibidos e o contador corresponde ao total de itens.
  2. Clique em Continue Shopping.
    - expect: A navegação retorna para /inventory.html.
    - expect: Os dois itens continuam marcados com Remove.
    - expect: O contador do carrinho continua correto.
  3. Abra o carrinho novamente.
    - expect: Os dois produtos permanecem no carrinho.

#### 3.4. Carrinho direto em novo contexto

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Em sessão autenticada, abra diretamente https://www.saucedemo.com/cart.html.
    - expect: O carrinho é exibido sem produtos em estado novo.
    - expect: As ações de continuar ou fazer checkout estão disponíveis e não encerram sessão.

### 4. Checkout

**Seed:** ``

#### 4.1. Fluxo completo de compra

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Autentique-se com standard_user e adicione Sauce Labs Backpack ao carrinho.
    - expect: O carrinho mostra 1 item e o preço unitário $29.99.
  2. Abra o carrinho e clique em Checkout.
    - expect: A página Checkout: Your Information é exibida em /checkout-step-one.html.
    - expect: Os campos First Name, Last Name e Zip/Postal Code são visíveis.
  3. Preencha First Name, Last Name e Zip/Postal Code válidos e clique em Continue.
    - expect: A página Checkout: Overview é exibida.
    - expect: São mostrados o produto, quantidade, preço, informação de pagamento, entrega e totais.
    - expect: O cálculo correto é Item total + Tax = Total.
  4. Clique em Finish.
    - expect: A página /checkout-complete.html é exibida.
    - expect: A mensagem Thank you for your order! aparece.
    - expect: O carrinho fica vazio.
    - expect: Os botões Back Home e Generate PDF order estão disponíveis.
  5. Clique em Back Home.
    - expect: A navegação retorna para /inventory.html.
    - expect: Nenhum item concluído permanece no carrinho.

#### 4.2. Validacao do primeiro nome

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Inicie o checkout com um item e deixe First Name vazio.
    - expect: Os campos Last Name e Zip/Postal Code podem ser preenchidos normalmente.
  2. Preencha Last Name e Zip/Postal Code e clique em Continue.
    - expect: É exibido Error: First Name is required.
    - expect: Não há avanço para a etapa de revisão.
    - expect: Os dados já preenchidos permanecem visíveis.

#### 4.3. Validacao do sobrenome

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Na etapa de informações, deixe Last Name vazio.
    - expect: First Name e Zip/Postal Code podem ser preenchidos normalmente.
  2. Preencha os demais campos e clique em Continue.
    - expect: É exibido Error: Last Name is required.
    - expect: Não há avanço para /checkout-step-two.html.

#### 4.4. Validacao do CEP

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Na etapa de informações, deixe Zip/Postal Code vazio.
    - expect: Os campos de nome podem ser preenchidos normalmente.
  2. Preencha First Name e Last Name e clique em Continue.
    - expect: É exibido Error: Postal Code is required.
    - expect: O usuário permanece na etapa de informações.
  3. Complete o campo CEP e clique novamente em Continue.
    - expect: O alerta é removido e a revisão é exibida.

#### 4.5. Cancelar checkout na etapa de informacoes

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Inicie o checkout e clique em Cancel.
    - expect: A navegação retorna para /cart.html.
    - expect: Os itens selecionados permanecem no carrinho.
    - expect: É possível retomar o checkout.

#### 4.6. Cancelar checkout na revisao

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Conclua os dados e avance até Checkout: Overview.
    - expect: Os totais e dados do pedido são exibidos.
  2. Clique em Cancel.
    - expect: A navegação retorna para /inventory.html.
    - expect: O carrinho mantém os itens ainda não finalizados.

### 5. Usuarios especiais e resiliencia

**Seed:** ``

#### 5.1. problem_user visualiza catalogo

**File:** `tests/user-types.spec.ts`

**Steps:**
  1. Autentique-se com problem_user e secret_sauce.
    - expect: O inventário é exibido e o usuário é considerado autenticado.
  2. Navegue por produtos, imagens e detalhes.
    - expect: Funcionalidades críticas não ficam bloqueadas.
    - expect: Qualquer inconsistente visual ou funcional observada deve ser registrada como defeito, especialmente imagens e persistência de estados.

#### 5.2. performance_glitch_user tolerancia temporal

**File:** `tests/user-types.spec.ts`

**Steps:**
  1. Autentique-se com performance_glitch_user e secret_sauce.
    - expect: A autenticação eventualmente conclui e abre /inventory.html.
    - expect: A execução não apresenta timeout prematuro.
  2. Execute navegação para carrinho e checkout.
    - expect: Todas as ações ficam disponíveis após o carregamento.
    - expect: O fluxo completo deve concluir sem erro da interface.

#### 5.3. error_user fluxo de checkout

**File:** `tests/user-types.spec.ts`

**Steps:**
  1. Autentique-se com error_user e secret_sauce.
    - expect: O inventário é carregado.
  2. Execute adição ao carrinho e preenchimento completo do checkout.
    - expect: As etapas críticas avançam corretamente ou eventuais bloqueios devem ser registrados e reproduzidos.
    - expect: A conclusão não deve depender de estado incompleto ou dados fictícios.

#### 5.4. Acesso direto sem autenticacao

**File:** `tests/user-types.spec.ts`

**Steps:**
  1. Em contexto novo e não autenticado, tente acessar diretamente /inventory.html.
    - expect: A aplicação redireciona para a página de login.
    - expect: Uma mensagem apropriada de autorização é exibida, quando aplicável.
    - expect: Nenhum dado de produtos é acessível sem autenticação.

#### 5.5. Navegacao pelo historico

**File:** `tests/user-types.spec.ts`

**Steps:**
  1. Autentique-se, adicione um item e avance até Checkout: Overview.
    - expect: Todas as páginas intermediárias carregam corretamente.
  2. Use o botão Back do navegador por duas etapas e depois navegue para frente.
    - expect: A aplicação não perde a sessão.
    - expect: Estados já concluídos não são reaplicados indevidamente.
    - expect: A navegação não cria pedido duplicado ou item fantasma no carrinho.

#### 5.6. Reset App State

**File:** `tests/user-types.spec.ts`

**Steps:**
  1. Adicione vários itens ao carrinho, abra o menu e clique em Reset App State.
    - expect: Os itens são removidos do carrinho.
    - expect: O contador volta ao estado vazio.
    - expect: Os botões dos produtos voltam de Remove para Add to cart.
    - expect: A sessão de usuário continua ativa.
