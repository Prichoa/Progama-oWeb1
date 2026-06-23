const btn = document.getElementById("carregar");
const container = document.getElementById("container");

btn.addEventListener("click", () => {

    fetch("filmes.json")
        .then(res => res.json())
        .then(filmes => {

            const html = filmes.map(filme => `
                <div class="card">
                    <h2>${filme.nome}</h2>
                    <p>Nota: ${filme.nota}</p>
                    <p>Gênero: ${filme.genero}</p>
                </div>
            `).join("");

            container.innerHTML = html;
        });
});