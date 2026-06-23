const btn = document.getElementById("btnCarregar");
const container = document.getElementById("container");

btn.addEventListener("click", () => {
    fetch("/Exercício1/ex1alunos.json")
        .then(resposta => resposta.json())
        .then(alunos => {

            container.innerHTML = "";

            alunos.forEach(aluno => {
                container.innerHTML += `
                    <div class="card">
                        <h3>${aluno.nome}</h3>
                        <p><strong>Idade:</strong> ${aluno.idade}</p>
                        <p><strong>Curso:</strong> ${aluno.curso}</p>
                        <p><strong>Cidade:</strong> ${aluno.cidade}</p>
                        <p><strong>Email:</strong> ${aluno.email}</p>
                    </div>
                `;
            });

        })
        .catch(erro => console.log(erro));
});