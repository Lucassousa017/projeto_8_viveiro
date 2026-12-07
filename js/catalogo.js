// catalogo.js - Catálogo do Viveiro Verde Perto

// == O array é uma lisa de itens guardados em ordem. Objeto é uma ficha com varios campos, cada um com nome e valores.
// let produtos cria a lista de todos os rodutos do catalago
let produtos = [
    { id: 1, nome: "Muda ornamental pequena", categoria: "Ornamentais", preco: 20, desconto: 10, ambiente: "Interno" },
    { id: 2, nome: "Muda ornamental grande", categoria: "Ornamentais", preco: 40, desconto: 25, ambiente: "Externo" },
    { id: 3, nome: "Manjericão em vaso", categoria: "Temperos", preco: 12, desconto: 0, ambiente: "Externo" },
    { id: 4, nome: "Kit de sementes", categoria: "Horta", preco: 16, desconto: 50, ambiente: "Externo" }
];
// idEmEdição Guarda o id do produto que está sendo editado. idParaExcuir guarda o id que o usuario clicou para excluir.
let proximoId = 5;
let idEmEdicao = null;
let idParaExcluir = null;

// Liga Java ao Html
const listaProdutos = document.getElementById("lista-produtos");
const avisoListaVazia = document.getElementById("aviso-lista-vazia");
const contadorTotal = document.getElementById("contador-total");
const contadorExibidos = document.getElementById("contador-exibidos");
const contadorOrnamentais = document.getElementById("contador-ornamentais");
const campoBusca = document.getElementById("campo-busca");
const filtroCategoria = document.getElementById("filtro-categoria");
//Formulario e campos
const formularioProduto = document.getElementById("formulario-produto");
const campoNome = document.getElementById("campo-nome");
const campoCategoria = document.getElementById("campo-categoria");
const campoPreco = document.getElementById("campo-preco");
const campoDesconto = document.getElementById("campo-desconto");
const campoAmbiente = document.getElementById("campo-ambiente");
// Mensagem de erro e alerta
const erroNome = document.getElementById("erro-nome");
const erroCategoria = document.getElementById("erro-categoria");
const erroPreco = document.getElementById("erro-preco");
const erroDesconto = document.getElementById("erro-desconto");
const erroAmbiente = document.getElementById("erro-ambiente");
const alertaGeral = document.getElementById("alerta-geral");
// Edição e visibilidade
const tituloFormulario = document.getElementById("titulo-formulario");
const areaFormulario = document.getElementById("area-formulario");
const avisoEdicao = document.getElementById("aviso-edicao");
const botaoSalvar = document.getElementById("botao-salvar");
const botaoCancelarEdicao = document.getElementById("botao-cancelar-edicao");
const botaoAlternarFormulario = document.getElementById("botao-alternar-formulario");  //botão de ocultar o formulário.
//Exclusão
const nomeProdutoExclusao = document.getElementById("nome-produto-exclusao");
const botaoConfirmarExclusao = document.getElementById("botao-confirmar-exclusao");
//cria ocontrole do modal do Bootstrap, que oferece show() e hide()
const modalExclusao = new bootstrap.Modal(document.getElementById("modal-exclusao"));


// funções para calculo 
function calcularPrecoFinal(preco, desconto) {
    return preco - (preco * desconto) / 100;
}


function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ===== Parte 1: exibição dos cards =====
function obterProdutosFiltrados() {
    const termo = campoBusca.value.trim().toLowerCase();
    const categoria = filtroCategoria.value;

    return produtos.filter(function (produto) {
        const nomeConfere = produto.nome.toLowerCase().includes(termo);
        const categoriaConfere = categoria === "" || produto.categoria === categoria;
        return nomeConfere && categoriaConfere;
    });
}

// A função criarcard recebe um produto e monta o card com JavaScript puro. 

function criarCard(produto) {
    const coluna = document.createElement("div");
    coluna.className = "col-12 col-md-6 col-lg-4";  // Cria a coluna da grade. define 1, 2 ou 3 colunas.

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

    botaoEditar.addEventListener("click", function () {
        iniciarEdicao(produto.id);
    });

    botaoExcluir.addEventListener("click", function () {
        abrirModalExclusao(produto.id);
    });

    botoes.append(botaoEditar, botaoExcluir);
    corpo.append(titulo, categoria, ambiente, precoOriginal, desconto, precoFinal, botoes);
    card.append(corpo);
    coluna.append(card);

    return coluna;
}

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

campoBusca.addEventListener("input", exibirCatalogo);
filtroCategoria.addEventListener("change", exibirCatalogo);

// ===== validação e cadastro =====
function mostrarErro(campo, erro, mensagem) {
    campo.classList.add("is-invalid");
    erro.textContent = mensagem;
}

function limparErro(campo, erro) {
    campo.classList.remove("is-invalid");
    erro.textContent = "";
}

function limparTodosOsErros() {
    limparErro(campoNome, erroNome);
    limparErro(campoCategoria, erroCategoria);
    limparErro(campoPreco, erroPreco);
    limparErro(campoDesconto, erroDesconto);
    limparErro(campoAmbiente, erroAmbiente);
}

function mostrarAlerta(mensagem, tipo) {
    alertaGeral.className = "alert alert-" + tipo;
    alertaGeral.textContent = mensagem;
}
//aparece a menssagem decadastro ou erro apos o cadastro

function esconderAlerta() {
    alertaGeral.className = "alert d-none";  
    alertaGeral.textContent = "";
}   
// Campo vazio não vira zero, devolve null
function lerNumero(campo) {
    if (campo.value.trim() === "") {
        return null;
    }
    return Number(campo.value);
}

// Valida todos os campos. Devolve os dados ou null se houver erro
function validarFormulario() {
    let valido = true;

    const nome = campoNome.value.trim();
    const categoria = campoCategoria.value;
    const preco = lerNumero(campoPreco);
    const desconto = lerNumero(campoDesconto);
    const ambiente = campoAmbiente.value.trim();

    if (nome.length < 2) {
        mostrarErro(campoNome, erroNome, "Informe o nome com pelo menos 2 caracteres.");
        valido = false;
    } else {
        limparErro(campoNome, erroNome);
    }

    if (categoria === "") {
        mostrarErro(campoCategoria, erroCategoria, "Selecione uma categoria.");
        valido = false;
    } else {
        limparErro(campoCategoria, erroCategoria);
    }

    if (preco === null) {
        mostrarErro(campoPreco, erroPreco, "Informe o preço.");
        valido = false;
    } else if (!Number.isFinite(preco) || preco < 0) {
        mostrarErro(campoPreco, erroPreco, "O preço deve ser um número maior ou igual a zero.");
        valido = false;
    } else {
        limparErro(campoPreco, erroPreco);
    }

    if (desconto === null) {
        mostrarErro(campoDesconto, erroDesconto, "Informe o desconto.");
        valido = false;
    } else if (!Number.isFinite(desconto) || desconto < 0 || desconto > 100) {
        mostrarErro(campoDesconto, erroDesconto, "O desconto deve estar entre 0 e 100.");
        valido = false;
    } else {
        limparErro(campoDesconto, erroDesconto);
    }

    if (ambiente.length < 2) {
        mostrarErro(campoAmbiente, erroAmbiente, "Informe o ambiente com pelo menos 2 caracteres.");
        valido = false;
    } else {
        limparErro(campoAmbiente, erroAmbiente);
    }

    if (!valido) {
        return null;
    }

    return { nome: nome, categoria: categoria, preco: preco, desconto: desconto, ambiente: ambiente };
}

function cadastrarProduto(dados) {
    const novoProduto = {
        id: proximoId,
        nome: dados.nome,
        categoria: dados.categoria,
        preco: dados.preco,
        desconto: dados.desconto,
        ambiente: dados.ambiente
    };

    proximoId++;
    produtos.push(novoProduto);
}

function limparFormulario() {
    formularioProduto.reset();
    limparTodosOsErros();
}

// ===== edição, exclusão e formulário =====
function buscarProdutoPorId(id) {
    for (const produto of produtos) {
        if (produto.id === id) {
            return produto;
        }
    }
    return null;
}

// ----- Edição -----
function iniciarEdicao(id) {
    const produto = buscarProdutoPorId(id);
    if (produto === null) {
        return;
    }

    idEmEdicao = id;

    campoNome.value = produto.nome;
    campoCategoria.value = produto.categoria;
    campoPreco.value = produto.preco;
    campoDesconto.value = produto.desconto;
    campoAmbiente.value = produto.ambiente;

    limparTodosOsErros();
    esconderAlerta();

    areaFormulario.classList.remove("d-none");
    areaFormulario.classList.add("modo-edicao", "border-warning");
    avisoEdicao.classList.remove("d-none");
    botaoCancelarEdicao.classList.remove("d-none");
    tituloFormulario.textContent = "Editar produto";
    botaoSalvar.textContent = "Salvar alterações";
    botaoAlternarFormulario.textContent = "Ocultar formulário";

    campoNome.focus();
}

function sairDoModoEdicao() {
    idEmEdicao = null;
    limparFormulario();

    areaFormulario.classList.remove("modo-edicao", "border-warning");
    avisoEdicao.classList.add("d-none");
    botaoCancelarEdicao.classList.add("d-none");
    tituloFormulario.textContent = "Cadastrar produto";
    botaoSalvar.textContent = "Cadastrar produto";
}

function salvarEdicao(dados) {
    const produto = buscarProdutoPorId(idEmEdicao);
    if (produto === null) {
        return;
    }

    produto.nome = dados.nome;
    produto.categoria = dados.categoria;
    produto.preco = dados.preco;
    produto.desconto = dados.desconto;
    produto.ambiente = dados.ambiente;
}

formularioProduto.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const dados = validarFormulario();

    if (dados === null) {
        mostrarAlerta("Corrija os campos indicados.", "danger");
        return;
    }

    if (idEmEdicao === null) {
        cadastrarProduto(dados);
        mostrarAlerta("Produto cadastrado com sucesso!", "success");
        limparFormulario();
    } else {
        salvarEdicao(dados);
        sairDoModoEdicao();
        mostrarAlerta("Alterações salvas com sucesso!", "success");
    }

    exibirCatalogo();
    campoNome.focus();
});

botaoCancelarEdicao.addEventListener("click", function () {
    sairDoModoEdicao();
    esconderAlerta();
});

// ----- Exclusão com modal -----
function abrirModalExclusao(id) {
    const produto = buscarProdutoPorId(id);
    if (produto === null) {
        return;
    }

    idParaExcluir = id;
    nomeProdutoExclusao.textContent = produto.nome;
    modalExclusao.show();
}

botaoConfirmarExclusao.addEventListener("click", function () {
    const idExcluido = idParaExcluir;

    produtos = produtos.filter(function (produto) {
        return produto.id !== idExcluido;
    });

    if (idEmEdicao === idExcluido) {
        sairDoModoEdicao();
    }

    idParaExcluir = null;
    modalExclusao.hide();
    exibirCatalogo();
    mostrarAlerta("Produto excluído com sucesso.", "success");
});

// ----- Mostrar / ocultar formulário -----
botaoAlternarFormulario.addEventListener("click", function () {
    areaFormulario.classList.toggle("d-none");

    if (areaFormulario.classList.contains("d-none")) {
        botaoAlternarFormulario.textContent = "Mostrar formulário";
    } else {
        botaoAlternarFormulario.textContent = "Ocultar formulário";
    }
});

// ===== Início =====
exibirCatalogo();
