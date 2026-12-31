/* LISTA DE OBJETOS: troque os exemplos pelos objetos reais.
   Para usar foto, preencha foto: "img/nome-do-arquivo.jpg"
   Categorias: roupas, material, garrafas, eletronicos, outros */
const objetos = [
    { nome: "Moletom azul", categoria: "roupas", local: "Ginásio", data: "01/01", icone: "🧥", foto: "" },
    { nome: "Estojo preto", categoria: "material", local: "Biblioteca", data: "01/01", icone: "✏️", foto: "" },
    { nome: "Garrafa térmica", categoria: "garrafas", local: "Pátio", data: "01/01", icone: "🧴", foto: "" },
    { nome: "Fone de ouvido", categoria: "eletronicos", local: "Sala de aula", data: "01/01", icone: "🎧", foto: "" },
    { nome: "Caderno de capa verde", categoria: "material", local: "Refeitório", data: "01/01", icone: "📓", foto: "" },
    { nome: "Guarda-chuva", categoria: "outros", local: "Entrada", data: "01/01", icone: "☂️", foto: "" }
];
const exemplos = true; // mude para false quando cadastrar os objetos reais

const lista = document.getElementById("objetos");
const busca = document.getElementById("busca");
const botoes = document.querySelectorAll(".filtros button");
let categoria = "todos";

// ignora acentos e maiúsculas na busca
const limpar = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function mostrar() {
    const termo = limpar(busca.value.trim());
    const achados = objetos.filter(o =>
        (categoria === "todos" || o.categoria === categoria) &&
        limpar(o.nome + " " + o.local).includes(termo));

    lista.innerHTML = achados.map(o => `
        <article class="objeto">
            <div class="foto">${o.foto
                ? `<img src="${o.foto}" alt="${o.nome}" loading="lazy">`
                : `<span aria-hidden="true">${o.icone}</span>`}</div>
            <h3>${o.nome}${exemplos ? " (exemplo)" : ""}</h3>
            <p>Encontrado em: ${o.local}<br>Data: ${o.data}</p>
        </article>`).join("");

    document.getElementById("contagem").textContent =
        achados.length === 1 ? "1 objeto" : achados.length + " objetos";
    document.getElementById("vazio").hidden = achados.length > 0;
}

busca.addEventListener("input", mostrar);
botoes.forEach(b => b.addEventListener("click", () => {
    categoria = b.dataset.cat;
    botoes.forEach(x => x.setAttribute("aria-pressed", x === b));
    mostrar();
}));
mostrar();
