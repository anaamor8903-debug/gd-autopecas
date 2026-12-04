// G&D Autopeças - Funções principais do carrinho

function obterCarrinho() {
    return JSON.parse(localStorage.getItem('carrinho')) || [];
}

function salvarCarrinho(carrinho) {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

// Adicionar produto ao carrinho
function adicionarAoCarrinho(produto) {
    const carrinho = obterCarrinho();

    const existente = carrinho.find(
        item => String(item.id) === String(produto.id)
    );

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: Number(produto.preco),
            imagem: produto.imagem,
            quantidade: 1
        });
    }

    salvarCarrinho(carrinho);

    alert('Produto adicionado ao carrinho!');
}

// Remover produto do carrinho
function removerDoCarrinho(id) {
    const carrinho = obterCarrinho().filter(
        item => String(item.id) !== String(id)
    );

    salvarCarrinho(carrinho);
}

// Alterar quantidade
function alterarQuantidade(id, quantidade) {
    const carrinho = obterCarrinho();

    const produto = carrinho.find(
        item => String(item.id) === String(id)
    );

    if (!produto) return;

    if (quantidade <= 0) {
        removerDoCarrinho(id);
        return;
    }

    produto.quantidade = quantidade;

    salvarCarrinho(carrinho);
}