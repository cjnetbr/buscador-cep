const formCep = document.querySelector("#cep-form");
const inputCep = document.querySelector("#cep-input");
const logradouro = document.querySelector("#logradouro");
const bairro = document.querySelector("#bairro");
const localidade = document.querySelector("#localidade");
const estado = document.querySelector("#estado");
const uf = document.querySelector("#uf");
const cep = document.querySelector("#cep");
const msgErro = document.querySelector(".msg-erro");

formCep.addEventListener("submit", async (e) => {
  e.preventDefault();

  //pegar o valor do input
  const findCep = inputCep.value.trim();

  //construção da url
  const url = `https://viacep.com.br/ws/${findCep}/json/`;

  //Remove asa menssagens de erro
  msgErro.textContent = "";

  try {
    //chamada do fetch
    const response = await fetch(url);

    //conveter a resposta (e aguardar)
    const data = await response.json();

    if (data.erro) {
      limparTabela();
      msgErro.textContent = "Cep não encontrado";
      return;
    }

    // console.log(data);
    //Esplicação linha do codigo linha a linha
    // - O JavaScript chega no primeiro await fetch(url) e "pausa" a execução dessa função específica.
    // - Ele libera o navegador para continuar respondendo a cliques e rolagens enquanto o servidor
    // da ViaCEP processa o pedido.
    // - Assim que a resposta chega, a função "acorda", guarda a resposta na variável response e segue
    // para a próxima linha.
    // - No segundo await response.json(), ele pausa de novo enquanto lê o corpo da resposta e o
    // transforma em um Objeto JavaScript.

    //Prencimento da tabela com os dados do objeto retornados.
    logradouro.textContent = data.logradouro;
    bairro.textContent = data.bairro;
    localidade.textContent = data.localidade;
    estado.textContent = data.estado;
    uf.textContent = data.uf;
    cep.textContent = data.cep;
  } catch (error) {
    limparTabela();
    msgErro.textContent = "Erro ao Buscar CEP (Verifique sua conexão)";
    console.error(error);
  }
});

function limparTabela() {
  logradouro.textContent = "";
  bairro.textContent = "";
  localidade.textContent = "";
  estado.textContent = "";
  uf.textContent = "";
  cep.textContent = "";
}
