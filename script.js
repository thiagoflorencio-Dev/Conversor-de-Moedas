//Seleciona o botão e avisa o que ele deve "ouvir" o clique
const botao = document.querySelector("#botaoConverter");

botao.addEventListener("click", async () => {
   
    // Pega o valor que o usuário digitou e a moeda que ele escolheu
    const valorParaConverter = document.querySelector("#valorReais").value;
    const moedaDestino = document.querySelector("#moedaSelecionada").value;
    const displayResultado = document.querySelector("#valorConvertido");

    // Validação básica: se não digitar nada, não faz nada
    if (valorParaConverter === "") return;

    // Montei a URL da API com base na moeda escolhida (USD, EUR ou BTC)
    const url = `https://economia.awesomeapi.com.br/last/${moedaDestino}-BRL`;

    try {
        // Chamamos a API e esperamos a resposta
        const response = await fetch(url);
        const dados = await response.json();

        // Pega o valor da cotação. 
        // Como o nome da chave muda (ex: USDBRL, EURBRL), usamos [moedaDestino + "BRL"]
        const cotacao = dados[moedaDestino + "BRL"].high;

        //Faz a conta e exibi na tela com 2 casas decimais
        const valorFinal = valorParaConverter / cotacao;
        
        displayResultado.innerHTML = `${moedaDestino}: ${valorFinal.toLocaleString('en-US', { style: 'currency', currency: moedaDestino })}`;

    } catch (error) {
        console.error("Erro ao buscar dados:", error);
        displayResultado.innerHTML = "Erro na conexão!";
    }
});