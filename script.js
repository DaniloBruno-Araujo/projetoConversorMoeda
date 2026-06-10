const valorUsuario = document.getElementById("Valor");
const moedaUsuario = document.getElementById("TipoDeMoeda");
const btn = document.getElementById("btn");
const displayRes = document.getElementById("displayRes");

function PegarMoeda() {
    const moeda = moedaUsuario.value;

    fetch(`https://economia.awesomeapi.com.br/json/last/${moeda}-BRL`)
    .then((response) => response.json())
    .then((data) => {
        MostrarResultado(data, moeda);    
    })

}

function MostrarResultado(data, moeda){
    const ChaveMoeda = moeda.replace("-", "");
    const ValorAtual = data[ChaveMoeda].bid
    const cotacao = (valorUsuario.value * ValorAtual).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
    const divRes = document.querySelector(".displayRes");

    divRes.innerHTML = `
    <div class="resultado box">
                <p>${ChaveMoeda.replace("BRL", "")} ${valorUsuario.value} = ${cotacao}</p>
                <p>${cotacao}</p>
            </div>
    `
}

btn.addEventListener("click", PegarMoeda);