🌱 Viveiro Verde Perto

Sistema de Cadastro e Gerenciamento de Produtos

Instituição: Instituto Federal do Piauí – IFPI
Campus: São Raimundo Nonato
Disciplina: Desenvolvimento Front-End II
Professor: Prof. Me. Igor Bezerra Reis
Aluno: Lucas Paes Sousa
Modalidade: Trabalho individual

---

1. Sobre o projeto

O Viveiro Verde Perto é um sistema web desenvolvido para cadastrar, organizar e gerenciar produtos de um viveiro de plantas.

O sistema permite cadastrar produtos, visualizar informações, calcular descontos, pesquisar por nome, filtrar por categoria, editar informações e excluir produtos com confirmação.

O projeto foi desenvolvido utilizando HTML, CSS, JavaScript e Bootstrap 5, aplicando conceitos de desenvolvimento Front-End e manipulação do DOM.

2. Objetivo

Desenvolver uma aplicação web interativa que permita o gerenciamento de produtos de um viveiro, colocando em prática os conhecimentos adquiridos na disciplina de Desenvolvimento Front-End II.

3. Tecnologias utilizadas

- HTML5: estruturação da página.
- CSS3: personalização visual e estilização.
- JavaScript: funcionalidades, cálculos, validações e manipulação do DOM.
- Bootstrap 5.3.3: criação de componentes e layout responsivo.
- Git e GitHub: versionamento e armazenamento do projeto.

4. Funcionalidades

1. Cadastro de produtos.
2. Validação dos campos do formulário.
3. Exibição de mensagens de erro e sucesso.
4. Cálculo automático do preço final com desconto.
5. Formatação dos preços em reais (R$).
6. Criação dinâmica de cards de produtos.
7. Busca de produtos pelo nome.
8. Filtro de produtos por categoria.
9. Edição dos produtos cadastrados.
10. Cancelamento da edição.
11. Exclusão de produtos com confirmação por modal.
12. Contador de produtos cadastrados.
13. Contador de produtos exibidos.
14. Contador específico de produtos ornamentais.
15. Opção de mostrar e ocultar o formulário.

5. Organização dos arquivos

Viveiro-Verde-Perto/
│
├── index.html
├── css/
│   └── estilo.css
├── js/
│   └── catalogo.js
└── README.md

6. Estrutura dos produtos

Cada produto possui os seguintes campos:

- ID: identificação do produto.
- Nome: nome do produto.
- Categoria: classificação do produto.
- Preço: valor original.
- Desconto: percentual de desconto.
- Ambiente: local indicado para o produto.

As categorias utilizadas são:

- Ornamentais
- Temperos
- Horta

7. Cálculo do preço final

O sistema utiliza uma função JavaScript para calcular o preço final do produto, considerando o percentual de desconto.

function calcularPrecoFinal(preco, desconto) {
    return preco - (preco * desconto) / 100;
}

O resultado é apresentado em reais, utilizando a formatação monetária brasileira.

8. Validação dos formulários

O sistema verifica se os campos foram preenchidos corretamente.

São realizadas as seguintes validações:

- Nome com pelo menos dois caracteres.
- Categoria obrigatória.
- Preço numérico maior ou igual a zero.
- Desconto entre 0% e 100%.
- Ambiente com pelo menos dois caracteres.

Quando existe algum erro, o sistema apresenta uma mensagem junto ao campo correspondente.

9. Testes realizados

A tabela apresenta os 16 testes previstos para verificar o funcionamento do sistema.

Nº| Teste| Resultado esperado| Situação
1| Abrir o catálogo| Exibir os quatro produtos iniciais| Pendente
2| Verificar os IDs| Iniciar com IDs 1 a 4 e próximo ID 5| Pendente
3| Cadastrar produto corretamente| Cadastrar e exibir o novo produto| Pendente
4| Deixar campos obrigatórios vazios| Mostrar mensagens de erro| Pendente
5| Cadastrar preço zero| Aceitar o valor R$ 0,00| Pendente
6| Aplicar desconto de 0%| Manter o preço original| Pendente
7| Aplicar desconto de 100%| Apresentar preço final zero| Pendente
8| Pesquisar pelo nome| Exibir produtos correspondentes| Pendente
9| Filtrar por categoria| Exibir somente a categoria selecionada| Pendente
10| Utilizar busca e filtro juntos| Aplicar os dois critérios simultaneamente| Pendente
11| Editar um produto| Alterar somente o produto escolhido| Pendente
12| Cancelar uma edição| Manter os dados originais| Pendente
13| Excluir produto| Solicitar confirmação e remover o produto selecionado| Pendente
14| Ocultar e mostrar formulário| Permitir ocultar e reabrir o formulário| Pendente
15| Conferir os contadores| Apresentar quantidades corretas| Pendente
16| Testar responsividade| Funcionar em telas de 375 px e 1280 px| Pendente

Observação: atualize a situação dos testes depois de executá-los.

10. Responsividade e acessibilidade

O projeto utiliza o sistema de grid do Bootstrap para adaptar a apresentação dos elementos conforme o tamanho da tela.

Também foram utilizados recursos de foco visível para facilitar a navegação por teclado.

Foram previstos testes em dispositivos com diferentes resoluções, incluindo 375 px e 1280 px.

11. Versionamento

O projeto utiliza Git e GitHub para organização e versionamento dos arquivos.

O histórico de desenvolvimento deve apresentar pelo menos seis commits significativos, demonstrando a evolução do projeto.

Link do repositório:
https://github.com/Lucassousa017/projeto_8_viveiro

12. Como executar o projeto

1. Baixe ou clone o repositório do GitHub.
2. Extraia os arquivos, caso tenha baixado em ZIP.
3. Abra a pasta do projeto.
4. Abra o arquivo "index.html" em um navegador.
5. Utilize o formulário para cadastrar e gerenciar os produtos.

O Bootstrap é carregado por CDN, portanto é necessário ter conexão com a internet para carregar seus recursos.

13. Considerações finais

O desenvolvimento do Viveiro Verde Perto permitiu aplicar conhecimentos de HTML, CSS, JavaScript e Bootstrap na construção de uma aplicação web interativa.

Durante o desenvolvimento, foram trabalhados conceitos importantes como manipulação do DOM, arrays, objetos, funções, eventos, condicionais, laços de repetição, validação de formulários e criação dinâmica de elementos.

O projeto contribuiu para o desenvolvimento da lógica de programação e para a compreensão prática do funcionamento de aplicações Front-End.

---

Desenvolvido por Lucas Paes Sousa
Instituto Federal do Piauí – IFPI
Campus São Raimundo Nonato
Desenvolvimento Front-End II