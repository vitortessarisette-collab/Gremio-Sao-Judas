
const materiais = [

    {
        titulo: "Resumo de funções",
        tipo: "resumos",
        materia: "Matemática",
        link: ""
    },

    {
        titulo: "Resumo de Revolução Industrial",
        tipo: "resumos",
        materia: "História",
        link: ""
    },

    {
        titulo: "Lista de interpretação de texto",
        tipo: "exercicios",
        materia: "Português",
        link: ""
    },

    {
        titulo: "Lista de cinemática",
        tipo: "exercicios",
        materia: "Física",
        link: ""
    },

    {
        titulo: "Prova do 1º trimestre",
        tipo: "provas",
        materia: "Química",
        link: ""
    },

    {
        titulo: "Prova do 2º trimestre",
        tipo: "provas",
        materia: "Biologia",
        link: ""
    },

    {
        titulo: "Videoaula de climas do Brasil",
        tipo: "videoaulas",
        materia: "Geografia",
        link: ""
    },

    {
        titulo: "Videoaula de verbos",
        tipo: "videoaulas",
        materia: "Inglês",
        link: ""
    }

];

const exemplos = true;

const tipos = {

    resumos: "Resumo",
    exercicios: "Exercícios",
    provas: "Prova anterior",
    videoaulas: "Videoaula"

};

const busca = document.getElementById("busca");

const botaoLimpar = document.getElementById("limpar-busca");

const gavetas = document.querySelectorAll(".gavetas button");

const abas = document.querySelectorAll(".abas button");

const fichario = document.getElementById("fichario");

const contagem = document.getElementById("contagem");

const catalogo = document.getElementById("catalogo");

let materia = "";

let tipo = "todos";

let jaDesceuNaPesquisa = false;

const limparTexto = texto =>

    texto.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

function irParaResultados() {

    catalogo.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

    catalogo.classList.remove("resultado-destaque");

    void catalogo.offsetWidth;

    catalogo.classList.add("resultado-destaque");

}

function mostrar() {

    const termo = limparTexto(busca.value.trim());

    const lista = materiais.filter(m => {

        const correspondeMateria =
            !materia || m.materia === materia;

        const correspondeTipo =
            tipo === "todos" || m.tipo === tipo;

        const informacoes = limparTexto(
            `${m.titulo} ${m.materia} ${tipos[m.tipo]}`
        );

        const correspondeBusca =
            informacoes.includes(termo);

        return correspondeMateria &&
            correspondeTipo &&
            correspondeBusca;

    });

    if (lista.length > 0) {

        fichario.innerHTML = lista.map(m => `

            <article class="ficha-c">

                <p class="codigo">
                    ${m.materia.toUpperCase()}
                </p>

                <h3>
                    ${m.titulo}${exemplos ? " (exemplo)" : ""}
                </h3>

                <p>

                    ${tipos[m.tipo]}

                    <br>

                    ${
                        m.link
                            ? `<a href="${m.link}" target="_blank" rel="noopener">Abrir ↗</a>`
                            : "Em breve"
                    }

                </p>

            </article>

        `).join("");

    } else {

        fichario.innerHTML = `

            <div class="sem-resultados">

                Nenhum material encontrado.

                Tente outra pesquisa ou altere os filtros.

            </div>

        `;

    }

    let mensagem = lista.length === 1

        ? "1 material encontrado"

        : `${lista.length} materiais encontrados`;


    if (materia) {

        mensagem += ` em ${materia}`;

    }


    if (tipo !== "todos") {

        mensagem += ` · ${tipos[tipo]}`;

    }


    contagem.textContent = mensagem;

    botaoLimpar.classList.toggle(
        "visivel",
        busca.value.length > 0
    );

}

busca.addEventListener("input", () => {

    mostrar();

    if (busca.value.trim() !== "" && !jaDesceuNaPesquisa) {

        jaDesceuNaPesquisa = true;

        irParaResultados();

    }

    if (busca.value.trim() === "") {

        jaDesceuNaPesquisa = false;

    }

});

botaoLimpar.addEventListener("click", () => {

    busca.value = "";

    jaDesceuNaPesquisa = false;

    mostrar();

    busca.focus();

});

gavetas.forEach(gaveta => {

    gaveta.addEventListener("click", () => {

        const selecionada = gaveta
            .querySelector("span")
            .textContent
            .trim();

        materia = materia === selecionada
            ? ""
            : selecionada;

        gavetas.forEach(botao => {

            const nome = botao
                .querySelector("span")
                .textContent
                .trim();

            botao.setAttribute(
                "aria-pressed",
                nome === materia ? "true" : "false"
            );

        });

        mostrar();

        irParaResultados();

    });

});

abas.forEach(aba => {

    aba.addEventListener("click", () => {

        tipo = aba.dataset.tipo;


        abas.forEach(botao => {

            botao.setAttribute(
                "aria-pressed",
                botao === aba ? "true" : "false"
            );

        });


        mostrar();

        irParaResultados();

    });

});

mostrar();
