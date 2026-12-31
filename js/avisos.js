/* LISTA DE AVISOS: troque os exemplos pelos avisos reais.
   data: "ano-mês-dia"
   prioridade: "urgente", "importante" ou "informativo"
   categoria: "gremio", "eventos", "campanhas" ou "escola" */
const avisos = [
    { data: "2027-03-08", prioridade: "urgente", categoria: "escola", titulo: "Prazo de inscrição", texto: "Use este espaço para o aviso que ninguém pode perder, com o que fazer e até quando." },
    { data: "2027-03-12", prioridade: "importante", categoria: "gremio", titulo: "Reunião aberta", texto: "Horário, local e assunto da reunião." },
    { data: "2027-03-19", prioridade: "informativo", categoria: "eventos", titulo: "Tarde cultural", texto: "Programação e como participar." },
    { data: "2027-03-22", prioridade: "importante", categoria: "campanhas", titulo: "Campanha de doação", texto: "O que arrecadar e onde entregar." },
    { data: "2027-03-26", prioridade: "informativo", categoria: "gremio", titulo: "Novidades do site", texto: "O que mudou e onde encontrar." }
];
const exemplos = true; // mude para false quando cadastrar os avisos reais

const nomes = { gremio: "Grêmio", eventos: "Eventos", campanhas: "Campanhas", escola: "Escola" };
const ordem = { urgente: 0, importante: 1, informativo: 2 };
const mural = document.getElementById("cartazes");
const botoes = document.querySelectorAll(".filtros button");

function mostrar(filtro) {
    // mais urgentes primeiro; depois, pela data
    const lista = avisos
        .filter(a => filtro === "todos" || a.categoria === filtro)
        .sort((a, b) => ordem[a.prioridade] - ordem[b.prioridade] || a.data.localeCompare(b.data));

    mural.innerHTML = lista.map(a => {
        const [ano, mes, dia] = a.data.split("-");
        const nomeMes = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"][mes - 1];
        return `
        <article class="cartaz ${a.prioridade}">
            <span class="prioridade">${a.prioridade}</span>
            <time class="data" datetime="${a.data}"><strong>${dia}</strong><span>${nomeMes}<br>${ano}</span></time>
            <h2>${a.titulo}${exemplos ? " (exemplo)" : ""}</h2>
            <p class="texto">${a.texto}</p>
            <p class="categoria">${nomes[a.categoria]}</p>
        </article>`;
    }).join("");
    document.getElementById("vazio").hidden = lista.length > 0;
}

botoes.forEach(b => b.addEventListener("click", () => {
    botoes.forEach(x => x.setAttribute("aria-pressed", x === b));
    mostrar(b.dataset.cat);
}));
mostrar("todos");
