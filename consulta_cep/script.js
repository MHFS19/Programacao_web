//busca os elementos no html e guarda na constante
const campo_cep = document.querySelector("#cep");
const botao_buscar = document.querySelector("#btn_buscar");
const campo_logradouro = document.querySelector("#logradouro");
const campo_bairro = document.querySelector("#bairro");
const campo_cidade = document.querySelector("#cidade");
const campo_estado = document.querySelector("#estado");


//funçao assincrona que espera a promessa(fetch) de uma resposta que é o cep
//depois de obter a resposta, armazenamos na variavel constante "dados" e depois retornamos o conteudo dela
async function buscar_endereco(cep){
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const dados = await resposta.json();
    return dados;
}

botao_buscar.addEventListener('click', async function(){

    const cep = campo_cep.value;
    const dados = await buscar_endereco(cep);

    if(dados.erro){
        campo_logradouro.textContent = "CEP não encontrado";
        campo_bairro.textContent = "";
        campo_cidade.textContent = "";
        campo_estado.textContent = "";

        return;
    }

        campo_logradouro.textContent = `Logradouro: ${dados.logradouro}`;
        campo_bairro.textContent = `Bairro: ${dados.bairro}`;
        campo_cidade.textContent = `Cidade: ${dados.localidade}`;
        campo_estado.textContent = `Estado: ${dados.estado}`;
}
)

campo_cep.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        botao_buscar.click();
    }

});
