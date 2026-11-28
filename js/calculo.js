// calculo.js
// Funções de cálculo e formatação do catálogo Viveiro Verde Perto

// Preço final = preço original - preço original * desconto / 100
function calcularPrecoFinal(preco, desconto) {
    return preco - (preco * desconto) / 100;
}

// Formata um número em reais. Exemplo: 1234.5 vira "R$ 1.234,50"
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
