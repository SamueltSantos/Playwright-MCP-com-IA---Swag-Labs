# Plano de Testes - Login SauceDemo

## Application Overview

Plano para validar a autenticação na página https://www.saucedemo.com/, incluindo campos obrigatórios, credenciais inválidas, conta bloqueada e login bem-sucedido usando os usuários de demonstração exibidos na página. Cada cenário parte da página de login em estado limpo, sem sessão autenticada.

## Test Scenarios

### 1. Autenticação na página de login

**Seed:** `tests/seed.spec.ts`

#### 1.1. Exibir validação quando o usuário não é informado

**File:** `tests/login/required-username.spec.ts`

**Steps:**
  1. Abra https://www.saucedemo.com/ em uma sessão nova, sem preencher os campos.
    - expect: A página de login é exibida com os campos Username e Password e o botão Login.
  2. Clique em Login sem informar usuário ou senha.
    - expect: O usuário permanece na página de login.
    - expect: Uma mensagem de erro informa que Username é obrigatório.

#### 1.2. Exibir validação quando a senha não é informada

**File:** `tests/login/required-password.spec.ts`

**Steps:**
  1. Abra a página de login em uma sessão nova.
    - expect: Os campos Username e Password estão vazios.
  2. Preencha Username com standard_user e deixe Password vazio.
  3. Clique em Login.
    - expect: O usuário permanece na página de login.
    - expect: Uma mensagem de erro informa que Password é obrigatório.

#### 1.3. Recusar credenciais inexistentes

**File:** `tests/login/invalid-credentials.spec.ts`

**Steps:**
  1. Abra a página de login em uma sessão nova.
    - expect: O formulário está vazio.
  2. Informe usuario_inexistente como usuário e senha_incorreta como senha.
  3. Clique em Login.
    - expect: O usuário permanece na página de login.
    - expect: A página informa que o usuário e a senha não correspondem a nenhum usuário cadastrado.

#### 1.4. Recusar senha incorreta para usuário válido

**File:** `tests/login/incorrect-password.spec.ts`

**Steps:**
  1. Abra a página de login em uma sessão nova.
    - expect: O formulário está vazio.
  2. Informe standard_user como usuário e uma senha incorreta.
  3. Clique em Login.
    - expect: O usuário permanece na página de login.
    - expect: A mensagem indica credenciais inválidas, sem autenticar o usuário.

#### 1.5. Impedir login de usuário bloqueado

**File:** `tests/login/locked-user.spec.ts`

**Steps:**
  1. Abra a página de login em uma sessão nova.
    - expect: A página apresenta as credenciais de demonstração disponíveis.
  2. Informe locked_out_user como usuário e secret_sauce como senha.
  3. Clique em Login.
    - expect: O usuário permanece na página de login.
    - expect: A página exibe a mensagem informando que esse usuário está bloqueado.

#### 1.6. Entrar com credenciais válidas

**File:** `tests/login/successful-login.spec.ts`

**Steps:**
  1. Abra a página de login em uma sessão nova.
    - expect: O formulário está disponível.
  2. Informe standard_user como usuário e secret_sauce como senha.
  3. Clique em Login.
    - expect: A autenticação é concluída e a URL muda para /inventory.html.
    - expect: A página de inventário de produtos é exibida.

#### 1.7. Enviar o formulário pela tecla Enter

**File:** `tests/login/login-with-enter.spec.ts`

**Steps:**
  1. Abra a página de login em uma sessão nova.
    - expect: Os campos Username e Password estão disponíveis.
  2. Informe standard_user como usuário e secret_sauce como senha.
  3. Pressione Enter enquanto o foco estiver no campo Password.
    - expect: O formulário é enviado como se o botão Login tivesse sido clicado.
    - expect: O usuário é direcionado para /inventory.html.

#### 1.8. Fechar a mensagem de erro de login

**File:** `tests/login/dismiss-login-error.spec.ts`

**Steps:**
  1. Abra a página de login e envie o formulário vazio.
    - expect: A mensagem de validação de usuário obrigatório é exibida.
  2. Clique no controle para dispensar a mensagem de erro.
    - expect: A mensagem de erro desaparece.
    - expect: A página de login e o formulário permanecem visíveis.
