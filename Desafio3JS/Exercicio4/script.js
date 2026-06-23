const btn = document.getElementById("btnProdutos");
const container = document.getElementById("container");

btn.addEventListener("click", () => {

    fetch("produtos.json")
        .then(res => res.json())
        .then(produtos => {

            container.innerHTML = produtos.map(produto => `
                <div class="card">
                    <h2>${produto.nome}</h2>
                    <p>Categoria: ${produto.categoria}</p>
                    <p>Preço: R$ ${produto.preco}</p>
                    <p>Estoque: ${produto.estoque}</p>
                </div>
            `).join("");

        });
});