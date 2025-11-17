# 🔍 Buscador de CEP

Uma Single Page Application (SPA) moderna que consome a API ViaCEP para buscar e exibir endereços automaticamente com base no CEP fornecido.

Este projeto foca no domínio de **JavaScript Assíncrono**, consumo de **APIs REST**, tratamento de erros com `try/catch` e manipulação dinâmica do DOM.

## 📸 Funcionalidades

- **Busca em Tempo Real:** Conecta-se à API ViaCEP para buscar dados.
- **Tratamento de Erros (Lógico):** Identifica quando um CEP é válido (8 dígitos) mas não existe na base de dados.
- **Tratamento de Erros (Rede):** Utiliza `try/catch` para gerenciar falhas de conexão ou quedas da API, protegendo a aplicação de quebras.
- **Interface Limpa:** Exibe os resultados em uma tabela organizada e limpa os dados anteriores a cada nova busca.
- **Prevenção de Recarregamento:** Gerencia o evento de `submit` do formulário para criar uma experiência fluida sem refresh da página.

## 🛠️ Tecnologias e Conceitos

- **HTML5 Semântico:** Estrutura de formulários e tabelas acessíveis.
- **CSS3:** Estilização responsiva.
- **JavaScript (ES6+):**
  - **Async/Await:** Para código assíncrono legível.
  - **Fetch API:** Para requisições HTTP.
  - **DOM Manipulation:** Para atualizar a interface com os dados recebidos.
  - **Error Handling:** Blocos `try...catch` para robustez.

## 🚀 Como Executar

1.  Clone este repositório.
2.  Abra o arquivo `cep.html` no seu navegador.
3.  Digite um CEP (ex: `01001000`) e clique em buscar.

---

_Desenvolvido como parte da jornada "Aprendendo JavaScript com IA"._
