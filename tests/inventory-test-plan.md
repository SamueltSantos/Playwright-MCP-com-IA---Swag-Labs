# Plano de Testes - Inventário SauceDemo

## Application Overview

Plano para validar a página protegida de inventário do SauceDemo e os fluxos imediatamente relacionados de detalhes do produto, carrinho e menu. A página /inventory.html redireciona para o login quando não há sessão; a exploração autenticada com standard_user mostrou seis produtos, quatro opções de ordenação, detalhes de produto, badge e ações do carrinho, e opções All Items, Dynamic Catalog, About, Logout e Reset App State no menu. O seed tests/seed.spec.ts é atualmente um placeholder; cada cenário abaixo especifica sua própria preparação para poder ser executado independentemente.

## Test Scenarios

### 1. Inventário, produtos e carrinho

**Seed:** `tests/seed.spec.ts`

#### 1.1. Redirecionar ao login quando o inventário é acessado sem sessão

**File:** `tests/inventory/access-requires-login.spec.ts`

**Steps:**
  1. Abra um contexto de navegador limpo, sem cookies nem armazenamento de sessão, e navegue diretamente para https://www.saucedemo.com/inventory.html.
    - expect: O acesso ao inventário não autenticado é recusado.
    - expect: O navegador é redirecionado para a página de login e uma mensagem explica que é necessário estar autenticado.

#### 1.2. Exibir os seis produtos e seus dados essenciais

**File:** `tests/inventory/catalog-content.spec.ts`

**Steps:**
  1. Abra uma sessão limpa, faça login com standard_user e secret_sauce, e aguarde /inventory.html.
    - expect: A página mostra o título Products e a lista do inventário.
  2. Inspecione os cartões de produto e seus dados.
    - expect: Há seis produtos, cada um com nome, imagem, preço e ação Add to cart.
    - expect: Os nomes são Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie e Test.allTheThings() T-Shirt (Red).
    - expect: Não há cartões duplicados nem dados de produto ausentes.

#### 1.3. Ordenar produtos por nome de A a Z

**File:** `tests/inventory/sort-name-ascending.spec.ts`

**Steps:**
  1. Inicie sessão limpa e autenticada com standard_user; na lista, selecione Name (A to Z) no controle Sort products.
    - expect: Os seis produtos permanecem visíveis.
    - expect: Os nomes aparecem em ordem alfabética crescente.

#### 1.4. Ordenar produtos por nome de Z a A

**File:** `tests/inventory/sort-name-descending.spec.ts`

**Steps:**
  1. Inicie sessão limpa e autenticada com standard_user; selecione Name (Z to A) no controle Sort products.
    - expect: Os seis produtos permanecem visíveis.
    - expect: Os nomes aparecem em ordem alfabética decrescente.

#### 1.5. Ordenar produtos por preço crescente

**File:** `tests/inventory/sort-price-ascending.spec.ts`

**Steps:**
  1. Inicie sessão limpa e autenticada com standard_user; selecione Price (low to high) no controle Sort products.
    - expect: Os seis produtos permanecem visíveis.
    - expect: Os preços estão em ordem não decrescente, do menor ao maior.
    - expect: Produtos com o mesmo preço continuam listados sem perda ou duplicação.

#### 1.6. Ordenar produtos por preço decrescente

**File:** `tests/inventory/sort-price-descending.spec.ts`

**Steps:**
  1. Inicie sessão limpa e autenticada com standard_user; selecione Price (high to low) no controle Sort products.
    - expect: Os seis produtos permanecem visíveis.
    - expect: Os preços estão em ordem não crescente, do maior ao menor.
    - expect: Produtos com o mesmo preço continuam listados sem perda ou duplicação.

#### 1.7. Adicionar e remover produto diretamente do inventário

**File:** `tests/inventory/add-and-remove-product.spec.ts`

**Steps:**
  1. Inicie uma sessão limpa e autenticada com standard_user, com o carrinho vazio.
    - expect: Todos os produtos exibem Add to cart e o badge do carrinho está ausente.
  2. No cartão Sauce Labs Backpack, clique em Add to cart.
    - expect: O botão desse produto muda para Remove.
    - expect: O badge do carrinho passa a indicar um item.
    - expect: Os outros cartões continuam com Add to cart.
  3. Clique em Remove no mesmo cartão.
    - expect: O botão volta a exibir Add to cart.
    - expect: O badge desaparece quando o carrinho fica vazio.

#### 1.8. Abrir detalhes do produto e retornar à lista

**File:** `tests/inventory/product-details-navigation.spec.ts`

**Steps:**
  1. Inicie sessão limpa e autenticada com standard_user e abra os detalhes de Sauce Labs Backpack clicando no nome ou na imagem.
    - expect: A página de detalhes exibe o nome, a imagem, a descrição e o preço corretos do Backpack.
    - expect: A ação de adicionar ao carrinho está disponível.
    - expect: O controle Back to products está visível.
  2. Clique em Back to products.
    - expect: O navegador retorna a /inventory.html.
    - expect: A lista de seis produtos é exibida.

#### 1.9. Confirmar produto no carrinho e continuar comprando

**File:** `tests/inventory/cart-content-and-continue-shopping.spec.ts`

**Steps:**
  1. Inicie sessão limpa e autenticada com standard_user; adicione Sauce Labs Backpack ao carrinho e abra o carrinho pelo ícone.
    - expect: A rota /cart.html é aberta.
    - expect: O carrinho contém Sauce Labs Backpack com quantidade 1 e preço $29.99.
    - expect: O badge indica um item e os botões Continue Shopping e Checkout estão visíveis.
  2. Clique em Continue Shopping.
    - expect: O navegador retorna a /inventory.html.
    - expect: O Backpack continua marcado com Remove e o badge do carrinho continua indicando um item.

#### 1.10. Limpar o carrinho usando Reset App State

**File:** `tests/inventory/reset-app-state.spec.ts`

**Steps:**
  1. Inicie sessão limpa e autenticada com standard_user; adicione um produto ao carrinho e abra o menu lateral.
    - expect: O menu oferece Reset App State.
    - expect: O produto está marcado como Remove e o badge indica um item antes do reset.
  2. Selecione Reset App State.
    - expect: O estado do carrinho é limpo: o badge desaparece e o botão do produto retorna para Add to cart.
    - expect: A lista de produtos permanece acessível.

#### 1.11. Validar navegação do menu e encerramento da sessão

**File:** `tests/inventory/menu-navigation-and-logout.spec.ts`

**Steps:**
  1. Inicie sessão limpa e autenticada com standard_user e abra o menu lateral.
    - expect: O menu exibe All Items, Dynamic Catalog, About, Logout e Reset App State.
  2. Selecione All Items.
    - expect: O menu fecha e o usuário permanece na página /inventory.html.
  3. Abra novamente o menu e selecione Logout.
    - expect: A sessão é encerrada e o usuário retorna à página de login.
    - expect: Uma nova tentativa de abrir diretamente /inventory.html redireciona para o login.
