# 🐾 PetCare

## Sobre o projeto

O PetCare é um site desenvolvido para facilitar o cuidado com animais de estimação. O objetivo é oferecer um espaço onde os tutores possam acessar informações e serviços relacionados à saúde e ao bem-estar dos seus pets.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Supabase
- Git e GitHub

## Funcionalidades

- Página inicial com apresentação do projeto.
- Cadastro de usuários.
- Login com e-mail e senha.
- Logout da conta.
- Página protegida para usuários autenticados.
- Exibição dos dados do usuário e do seu animal.

## Autenticação com Supabase

O sistema utiliza o Supabase para armazenar e autenticar os usuários.

As principais funções utilizadas são:

- `auth.signUp()`: realiza o cadastro.
- `auth.signInWithPassword()`: realiza o login.
- `auth.signOut()`: encerra a sessão.
- `auth.getSession()`: verifica se existe um usuário conectado.

## Como executar o projeto

1. Clone o repositório do GitHub.
2. Abra a pasta PetCare no VS Code.
3. Configure o arquivo `supabase.js` com a URL e a Publishable key do seu projeto.
4. Abra o arquivo `index.html` utilizando a extensão Live Server.

## Desenvolvedor

Projeto desenvolvido por Karlus Emanuel Melo de Carvalho, estudante do 2º ano de Informática do IFTO.

## Objetivo acadêmico

Projeto desenvolvido como atividade prática para aplicar conhecimentos de desenvolvimento web, JavaScript, autenticação e integração com banco de dados.