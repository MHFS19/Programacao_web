const campo_data = document.querySelector("#data");
const campo_resultado = document.querySelector("#resultado");
const botao_buscar = document.querySelector("#btn_buscar");


async function buscar_feriado(data) {

    const resposta = await fetch(
        `https://brasilapi.com.br/api/feriados/v1/${data}`
    );

    if (!resposta.ok) {
        return null;
    }

    const dados = await resposta.json();

    return dados;
}


botao_buscar.addEventListener("click", async function() {

    const data = campo_data.value;

    campo_resultado.innerHTML = "";

    if (data === "") {
        campo_resultado.innerHTML = "Digite um ano.";
        return;
    }

    const dados = await buscar_feriado(data);

    if (dados === null) {
        campo_resultado.innerHTML = "Feriados não encontrados.";
        return;
    }

    dados.forEach(function(feriado) {

        campo_resultado.innerHTML += `
            <p>
                Data: ${feriado.date}<br>
                Nome: ${feriado.name}<br>
                Tipo: ${feriado.type}<br>
                Dia da semana: ${feriado.weekday}
            </p>
        `;

    });

});


campo_data.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        botao_buscar.click();
    }

});