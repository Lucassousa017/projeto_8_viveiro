// catalogo.js - Parte 1: dados e exibição dos cards

// ===== Dados =====
let produtos = [
    { id: 1, nome: "Muda ornamental pequena", categoria: "Ornamentais", preco: 20, desconto: 10, ambiente: "Interno" },
    { id: 2, nome: "Muda ornamental grande", categoria: "Ornamentais", preco: 40, desconto: 25, ambiente: "Externo" },
    { id: 3, nome: "Manjericão em vaso", categoria: "Temperos", preco: 12, desconto: 0, ambiente: "Externo" },
    { id: 4, nome: "Kit de sementes", categoria: "Horta", preco: 16, desconto: 50, ambiente: "Externo" }
];

let proximoId = 5;

// ===== Elementos da página =====
const listaProdutos = document.getElementById("lista-produtos");
const avisoListaVazia = document.getElementById("aviso-lista-vazia");
const contadorTotal = document.getElementById("contador-total");
const contadorExibidos = document.getElementById("contador-exibidos");
const contadorOrnamentais = document.getElementById("contador-ornamentais");
const campoBusca = document.getElementById("campo-busca");
const filtroCategoria = document.getElementById("filtro-categoria");

// ===== Filtro (busca + categoria combinadas) =====
function obterProdutosFiltrados() {
    const termo = campoBusca.value.trim().toLowerCase();
    const categoria = filtroCategoria.value;

    return produtos.filter(function (produto) {
        const nomeConfere = produto.nome.toLowerCase().includes(termo);
        const categoriaConfere = categoria === "" || produto.categoria === categoria;
        return nomeConfere && categoriaConfere;
    });
}

// ===== Criação de um card =====
function criarCard(produto) {
    const coluna = document.createElement("div");
    coluna.className = "col-12 col-md-6 col-lg-4";

    const card = document.createElement("div");
    card.className = "card h-100";

    const corpo = document.createElement("div");
    corpo.className = "card-body";

    const titulo = document.createElement("h3");
    titulo.className = "card-title h5";
    titulo.textContent = produto.nome;

    const categoria = document.createElement("p");
    categoria.className = "mb-1";
    categoria.textContent = "Categoria: " + produto.categoria;

    const ambiente = document.createElement("p");
    ambiente.className = "mb-1";
    ambiente.textContent = "Ambiente indicado: " + produto.ambiente;

    const precoOriginal = document.createElement("p");
    precoOriginal.className = "mb-1";
    precoOriginal.textContent = "Preço original: " + formatarMoeda(produto.preco);

    const desconto = document.createElement("p");
    desconto.className = "mb-1";
    desconto.textContent = "Desconto: " + produto.desconto + "%";

    const precoFinal = document.createElement("p");
    precoFinal.className = "fw-bold text-success";
    precoFinal.textContent = "Preço final: " + formatarMoeda(calcularPrecoFinal(produto.preco, produto.desconto));

    const botoes = document.createElement("div");
    botoes.className = "d-flex gap-2";

    const botaoEditar = document.createElement("button");
    botaoEditar.type = "button";
    botaoEditar.className = "btn btn-outline-primary btn-sm";
    botaoEditar.textContent = "Editar";

    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.className = "btn btn-outline-danger btn-sm";
    botaoExcluir.textContent = "Excluir";

    botoes.append(botaoEditar, botaoExcluir);
    corpo.append(titulo, categoria, ambiente, precoOriginal, desconto, precoFinal, botoes);
    card.append(corpo);
    coluna.append(card);

    return coluna;
}

// ===== Contadores =====
function atualizarContadores(quantidadeExibida) {
    let totalOrnamentais = 0;

    for (const produto of produtos) {
        if (produto.categoria === "Ornamentais") {
            totalOrnamentais++;
        }
    }

    contadorTotal.textContent = "Total cadastrado: " + produtos.length;
    contadorExibidos.textContent = "Exibidos: " + quantidadeExibida;
    contadorOrnamentais.textContent = "Produtos ornamentais: " + totalOrnamentais;
}

// ===== Exibição do catálogo =====
function exibirCatalogo() {
    const listaFiltrada = obterProdutosFiltrados();

    listaProdutos.textContent = "";

    for (const produto of listaFiltrada) {
        listaProdutos.append(criarCard(produto));
    }

    if (listaFiltrada.length === 0) {
        avisoListaVazia.classList.remove("d-none");
    } else {
        avisoListaVazia.classList.add("d-none");
    }

    atualizarContadores(listaFiltrada.length);
}

// ===== Eventos de busca e filtro =====
campoBusca.addEventListener("input", exibirCatalogo);
filtroCategoria.addEventListener("change", exibirCatalogo);

// ===== Início =====
exibirCatalogo();
