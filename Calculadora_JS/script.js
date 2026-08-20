//document representa a pagina inteira
//querySelector procura dentro da página toda o elemento com aquele id
//cada constante é um controle remoto do elemento que criamos no HTML
const campo1 = document.querySelector('#numero1');
const campo2 = document.querySelector('#numero2');
const botao_somar = document.querySelector('#btnSomar');
const botao_subtrair = document.querySelector('#btnSubtrair');
const botao_multiplicar = document.querySelector('#btnMultiplicar');
const botao_dividir = document.querySelector('#btnDividir');
const resultado = document.querySelector('#resultado');

function somar(a, b){
    return a + b;
}

function subtrair(a, b){
    return a - b;
}

function multiplicar(a, b){
    return a * b;
}

function dividir(a, b){
    return a / b;
}

botao_somar.addEventListener('click', function(){

    //O campo sempre devolve em texto (String), provavel concatenação
    //O Number converte o texto em numero evitando esse problema
    const valor1 = Number(campo1.value);
    const valor2 = Number(campo2.value);

    resultado.textContent = `Resultado: ${somar(valor1, valor2)}`;

}
)

botao_subtrair.addEventListener('click', function(){

    //O campo sempre devolve em texto (String), provavel concatenação
    //O Number converte o texto em numero evitando esse problema
    const valor1 = Number(campo1.value);
    const valor2 = Number(campo2.value);

    resultado.textContent = `Resultado: ${subtrair(valor1, valor2)}`;

}
)

botao_multiplicar.addEventListener('click', function(){

    //O campo sempre devolve em texto (String), provavel concatenação
    //O Number converte o texto em numero evitando esse problema
    const valor1 = Number(campo1.value);
    const valor2 = Number(campo2.value);

    resultado.textContent = `Resultado: ${multiplicar(valor1, valor2)}`;

}
)

botao_dividir.addEventListener('click', function(){

    //O campo sempre devolve em texto (String), provavel concatenação
    //O Number converte o texto em numero evitando esse problema
    const valor1 = Number(campo1.value);
    const valor2 = Number(campo2.value);

    resultado.textContent = `Resultado: ${dividir(valor1, valor2)}`;

}
)