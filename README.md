# Viveiro Verde Perto

Projeto final de Desenvolvimento Front-End II, IFPI Campus São Raimundo Nonato, Tecnologia em Sistemas para Internet.

**Integrante:** Lucas Paes (trabalho individual, autorizado pelo professor)
**Repositório:** https://github.com/Lucassousa017/projeto_8_viveiro

## Objetivo

Catálogo dinâmico de página única para o Viveiro Verde Perto. Permite cadastrar, editar, excluir, pesquisar e filtrar produtos sem recarregar a página.

## Como abrir

Baixe o repositório e abra o `index.html` no navegador. Os dados ficam em um array durante a execução e voltam ao estado inicial ao atualizar a página (não há persistência).

## Funcionalidades

- Cadastro com validação de todos os campos, com erro junto a cada campo
- Preço final calculado por função (preço − preço × desconto / 100), exibido em reais
- Edição pelo ID, com botão Cancelar edição
- Exclusão com confirmação em modal
- Busca pelo nome (evento `input`) combinada com filtro de categoria (evento `change`)
- Botão para ocultar e mostrar o formulário sem perder o que foi digitado
- IDs nunca reutilizados na mesma execução
- Contadores: total cadastrado, exibidos e produtos ornamentais

## Recursos do Bootstrap utilizados

Bootstrap 5.3.3, carregado por **CDN** (depende de internet): navbar recolhível, container e grid, formulários, buttons, cards, alerts, badges e modal.

## Campo e contador específicos

- **Campo específico:** Ambiente indicado (propriedade `ambiente`)
- **Contador específico:** "Produtos ornamentais: N", calculado sobre o array completo (começa em 2)
- **Categorias:** Ornamentais, Temperos, Horta

## Participação

Trabalho individual: Lucas Paes desenvolveu HTML, CSS, JavaScript, documentação e testes.

## Limitações conhecidas

- Sem persistência: atualizar a página restaura os 4 produtos iniciais.
- Bootstrap por CDN: sem internet, o visual e o modal não funcionam.

## Testes

| Caso | Ação ou entrada | Resultado esperado | Resultado observado |
|---|---|---|---|
| 1 | Abrir o sistema | Quatro cards; total 4; exibidos 4; contador 2; aviso de lista vazia oculto | |
| 2 | Enviar o formulário vazio | Mensagens nos campos obrigatórios; nenhum cadastro | |
| 3 | Preço −1 e desconto 101 | Os dois erros aparecem junto aos campos; dados digitados continuam | |
| 4 | Preço 0 e desconto 0; depois desconto 100 | Valores aceitos; com desconto 100, preço final R$ 0,00 | |
| 5 | Produto válido, preço 240, desconto 25, categoria Temperos ou Horta | ID 5; preço final R$ 180,00; total 5; contador continua 2 | |
| 6 | Buscar " MUDA " (espaços e maiúsculas) | Aparecem Muda ornamental pequena e grande | |
| 7 | Combinar a busca com a categoria Temperos | Nenhum card; aviso "Nenhum produto encontrado." visível | |
| 8 | Limpar a busca e voltar para Todas as categorias | Lista completa, sem duplicados | |
| 9 | Digitar um nome, ocultar e reabrir o formulário | O texto continua no campo | |
| 10 | Editar um produto inicial, alterar um dado e salvar | Modo de edição identificado; mesmo ID e mesma quantidade | |
| 11 | Editar, alterar o nome e clicar em Cancelar edição | Dados originais mantidos no array e no card | |
| 12 | Excluir pelo modal: cancelar, depois confirmar | Cancelar mantém; confirmar remove só aquele ID | |
| 13 | Cadastrar dois produtos com o mesmo nome; editar um e excluir o outro | Cada ação afeta só o produto do ID escolhido | |
| 14 | Com busca ativa, mudar a categoria de uma Ornamental; depois excluir um produto em edição | Contador diminui em 1; modo de edição termina e formulário limpa | |
| 15 | Excluir todos e cadastrar outro | Total 0, exibidos 0, contador 0, aviso visível; novo ID maior que todos os anteriores | |
| 16 | Testar em 375 px e 1280 px, com teclado, navbar e modal | Conteúdo legível, ações pelo teclado, sem rolagem horizontal | |
