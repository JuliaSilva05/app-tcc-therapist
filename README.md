# app-tcc-therapist

Aplicativo móvel desenvolvido para o Trabalho de Conclusão de Curso **Software de Apoio à Terapia de Pessoas com Afasia de Broca**, do curso de Ciência da Computação da Universidade Católica de Pernambuco (UNICAP).

## Sobre o projeto

Este repositório contém o aplicativo destinado a fonoaudiólogos, desenvolvido para auxiliar na elaboração e organização de atividades terapêuticas personalizadas para pacientes com afasia de Broca.

O aplicativo permite que profissionais criem questões utilizando textos, imagens e dicas, organizem essas questões em atividades e as atribuam a pacientes vinculados.

O projeto integra um sistema composto por dois aplicativos móveis e um backend compartilhado.

## Tecnologias utilizadas

- **React Native:** desenvolvimento do aplicativo móvel.
- **TypeScript:** linguagem utilizada na implementação.
- **Expo:** ferramentas de desenvolvimento e execução.
- **Expo Router:** navegação entre telas.
- **NativeWind:** estilização das interfaces.
- **Node.js, MongoDB e Cloudflare R2:** tecnologias utilizadas pelos serviços de backend e armazenamento.

## Funcionalidades

O aplicativo contempla:

- Cadastro e autenticação de fonoaudiólogos.
- Pesquisa de pacientes cadastrados.
- Envio de solicitações de vínculo pelo aplicativo.
- Visualização de pacientes vinculados e suas informações.
- Personalização dos nomes de exibição dos pacientes.
- Criação de questões com enunciados, imagens, dicas e recursos de áudio.
- Consulta de questões cadastradas.
- Criação de atividades utilizando questões previamente cadastradas.
- Atribuição de atividades a pacientes.
- Consulta das atividades criadas e dos pacientes aos quais foram atribuídas.

Algumas funcionalidades previstas ainda estão em desenvolvimento, incluindo edição e exclusão de questões e atividades, organização por categorias, convites por e-mail e correção das respostas enviadas pelos pacientes.

## Instalação e execução

### Pré-requisitos

- Node.js e npm.
- Ambiente Expo configurado.
- Dispositivo Android para os testes.
- Backend da aplicação configurado e acessível.

### Executando localmente

Clone o repositório:

```bash
git clone https://github.com/JuliaSilva05/app-tcc-therapist.git
cd app-tcc-therapist
```

Instale as dependências:

```bash
npm install
```

Inicie o projeto:

```bash
npx expo start
```

Siga as instruções apresentadas no terminal para executar o aplicativo em um ambiente compatível.

Para utilizar as funcionalidades que dependem de informações armazenadas, o backend deve estar em execução e o endereço da API deve estar configurado corretamente.

O desenvolvimento e os testes acadêmicos foram realizados principalmente em um dispositivo Android.

## Repositórios relacionados

- [Backend da aplicação](https://github.com/JuliaSilva05/app-tcc-api)
- [Aplicativo dos pacientes](https://github.com/JuliaSilva05/app-tcc-patient)

## Estado do projeto

O aplicativo representa uma versão inicial da ferramenta proposta no TCC. Embora parte das funcionalidades de gerenciamento de pacientes e criação de atividades tenha sido implementada, ainda existem recursos pendentes e oportunidades de aperfeiçoamento.

Como continuidade do projeto, estão previstas melhorias funcionais, avaliações de usabilidade e acessibilidade e testes em outros dispositivos e sistemas operacionais.

## Autoria

**Júlia Silva Souto**

Trabalho de Conclusão de Curso — Ciência da Computação  
Universidade Católica de Pernambuco (UNICAP), 2026.
