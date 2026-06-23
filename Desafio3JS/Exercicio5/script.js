const container = document.getElementById("container-cursos");
const filtro = document.getElementById("filtroCategoria");

let cursos = [];

fetch("cursos.json")
    .then(res => res.json())
    .then(dados => {
        cursos = dados;
        renderizarCursos(cursos);
    });

function renderizarCursos(listaCursos){

    container.innerHTML = listaCursos.map(curso => {

        const modulosHTML = curso.modulos
            .map(modulo => `<li>${modulo}</li>`)
            .join("");

        return `
            <div class="card ${curso.vagasEsgotadas ? "esgotado" : ""}">

                ${
                    curso.vagasEsgotadas
                    ? `<div class="tag">Inscrições Encerradas</div>`
                    : ""
                }

                <h2>${curso.titulo}</h2>

                <p><strong>Categoria:</strong> ${curso.categoria}</p>

                <p>
                    <strong>Instrutor:</strong>
                    ${curso.instrutor.nome}
                </p>

                <p>
                    <strong>Experiência:</strong>
                    ${curso.instrutor.experiencia}
                </p>

                <h4>Módulos</h4>

                <ul>
                    ${modulosHTML}
                </ul>

            </div>
        `;
    }).join("");
}

filtro.addEventListener("change", () => {

    const categoriaSelecionada = filtro.value;

    if(categoriaSelecionada === "Todos"){
        renderizarCursos(cursos);
        return;
    }

    const cursosFiltrados = cursos.filter(curso =>
        curso.categoria === categoriaSelecionada
    );

    renderizarCursos(cursosFiltrados);
});