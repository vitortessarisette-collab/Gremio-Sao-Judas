
/* ========================================
   LISTA DE OPORTUNIDADES

   Para adicionar uma oportunidade:
   - titulo: nome da oportunidade
   - categoria: olimpiadas, cursos, concursos,
     bolsas, eventos ou projetos
   - prazo: ano-mês-dia
   - destaque: true para aparecer no destaque
   - texto: pequena descrição
   - link: endereço de inscrição ou ""

   Para oportunidades permanentes, use prazo: ""
======================================== */

const oportunidades = [

    {
        titulo: "Olimpíada de conhecimento",
        categoria: "olimpiadas",
        prazo: "2027-03-12",
        destaque: true,
        texto: "Quem pode participar, como se inscrever e o que estudar.",
        link: ""
    },

    {
        titulo: "Concurso de redação",
        categoria: "concursos",
        prazo: "2027-03-26",
        texto: "Tema, formato e regras de envio.",
        link: ""
    },

    {
        titulo: "Feira de ciências",
        categoria: "eventos",
        prazo: "2027-04-09",
        texto: "Data, local e como inscrever o projeto.",
        link: ""
    },

    {
        titulo: "Programa de bolsas",
        categoria: "bolsas",
        prazo: "2027-04-23",
        texto: "Requisitos e documentos necessários.",
        link: ""
    },

    {
        titulo: "Projeto estudantil",
        categoria: "projetos",
        prazo: "2027-03-19",
        texto: "Como participar e quem procurar.",
        link: ""
    },

    {
        titulo: "Khan Academy",
        categoria: "cursos",
        prazo: "",
        texto: "Aulas e exercícios gratuitos.",
        link: "https://pt.khanacademy.org"
    },

    {
        titulo: "freeCodeCamp",
        categoria: "cursos",
        prazo: "",
        texto: "Aulas práticas de programação.",
        link: "https://www.freecodecamp.org/portuguese/"
    }

]

const nomes = {
    olimpiadas: "Olimpíadas",
    cursos: "Cursos",
    concursos: "Concursos",
    bolsas: "Bolsas",
    eventos: "Eventos",
    projetos: "Projetos"
};

const meses = [
    "janeiro",
    "fevereiro",
    "março",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro"
];

const DIAS_EM_BREVE = 14;

const hoje = new Date();
hoje.setHours(0, 0, 0, 0);

const lista = document.getElementById("lista");
const grade = document.getElementById("grade");
const avisoData = document.getElementById("aviso-data");

function data(texto) {

    const [ano, mes, dia] = texto.split("-").map(Number);

    return new Date(ano, mes - 1, dia);

}

function formatarData(texto) {

    const d = data(texto);

    return `${d.getDate()} de ${meses[d.getMonth()]} de ${d.getFullYear()}`;

}

const ativas = oportunidades
    .filter(o => !o.prazo || data(o.prazo) >= hoje)
    .sort((a, b) =>
        (a.prazo || "9999").localeCompare(b.prazo || "9999")
    );

const comPrazo = ativas.filter(o => o.prazo);

function etiqueta(o) {

    if (!o.prazo) {
        return `<span class="etiqueta permanente">Permanente</span>`;
    }

    const dias = (data(o.prazo) - hoje) / 86400000;

    if (dias <= DIAS_EM_BREVE) {
        return `<span class="etiqueta breve">Encerrando em breve</span>`;
    }

    return `<span class="etiqueta aberta">Inscrições abertas</span>`;

}

function link(o) {

    if (!o.link) {
        return "";
    }

    return `
        <a href="${o.link}" target="_blank" rel="noopener">
            Acessar ↗
        </a>
    `;

}

let categoria = "todas";
let diaEscolhido = "";

let mes = comPrazo.length
    ? data(comPrazo[0].prazo)
    : new Date(hoje);

mes.setDate(1);

function calendario() {

    const ano = mes.getFullYear();
    const numeroMes = mes.getMonth();

    document.getElementById("nome-mes").textContent =
        `${meses[numeroMes]} ${ano}`;

    let html = "";

    const diasSemana = ["D", "S", "T", "Q", "Q", "S", "S"];

    diasSemana.forEach(dia => {
        html += `<span class="semana-d">${dia}</span>`;
    });

    const primeiroDia = new Date(ano, numeroMes, 1).getDay();

    for (let i = 0; i < primeiroDia; i++) {
        html += `<span class="dia-c"></span>`;
    }

    const totalDias = new Date(ano, numeroMes + 1, 0).getDate();

    for (let dia = 1; dia <= totalDias; dia++) {

        const chave =
            `${ano}-${String(numeroMes + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;

        const temOportunidade = comPrazo.some(o => o.prazo === chave);

        const selecionado = diaEscolhido === chave;


        if (temOportunidade) {

            html += `
                <button
                    type="button"
                    class="dia-c"
                    data-dia="${chave}"
                    aria-label="${dia} de ${meses[numeroMes]} de ${ano}, com oportunidade"
                    aria-pressed="${selecionado}"
                >
                    ${dia}
                </button>
            `;

        } else {

            html += `
                <span class="dia-c">${dia}</span>
            `;

        }

    }

    grade.innerHTML = html;

}

const botoes = document.querySelectorAll(".filtros button");

function marcarFiltros() {

    botoes.forEach(botao => {

        botao.setAttribute(
            "aria-pressed",
            botao.dataset.cat === categoria
        );

    });

}

function listar() {

    const itens = ativas.filter(o => {

        if (diaEscolhido) {
            return o.prazo === diaEscolhido;
        }

        return categoria === "todas" || o.categoria === categoria;

    });


    lista.innerHTML = itens.map(o => {

        const d = o.prazo ? data(o.prazo) : null;

        const dia = d ? d.getDate() : "∞";

        const mesTexto = d
            ? meses[d.getMonth()].slice(0, 3)
            : "sempre";

        return `

            <article class="item ${diaEscolhido ? "item-selecionado" : ""}">

                <div class="quando">
                    <strong>${dia}</strong>
                    <span>${mesTexto}</span>
                </div>

                <div class="item-conteudo">

                    <span class="categoria-item">
                        ${nomes[o.categoria]}
                    </span>

                    <h3>${o.titulo}${o.prazo ? " (exemplo)" : ""}</h3>

                    <p>${o.texto}</p>

                    ${link(o)}

                </div>

                ${etiqueta(o)}

            </article>

        `;

    }).join("") || `
        <p class="vazio">
            Nenhuma oportunidade encontrada nesta seleção.
        </p>
    `;

    if (diaEscolhido) {

        avisoData.innerHTML = `

            <div>
                <span class="aviso-data-titulo">
                    FILTRO POR DATA
                </span>

                <p>
                    Exibindo oportunidades de
                    <strong>${formatarData(diaEscolhido)}</strong>.
                </p>
            </div>

            <button type="button" id="limpar-data">
                Ver todas ✕
            </button>

        `;

        avisoData.style.display = "flex";

    } else {

        avisoData.style.display = "none";

    }

}

function mostrarDestaque() {

    const d = comPrazo.find(o => o.destaque) || comPrazo[0];

    if (!d) {

        document.getElementById("destaque").innerHTML = `
            <span class="destaque-legenda">EM DESTAQUE</span>
            <h2>Novidades em breve.</h2>
            <p>Estamos preparando novas oportunidades.</p>
        `;

        return;

    }


    const prazo = data(d.prazo);

    document.getElementById("destaque").innerHTML = `

        <span class="destaque-legenda">
            EM DESTAQUE
        </span>

        <div class="data-g">
            ${prazo.getDate()}
        </div>

        <p>de ${meses[prazo.getMonth()]}</p>

        <h2>${d.titulo}</h2>

        <p>${d.texto}</p>

        ${link(d)}

        ${etiqueta(d)}

    `;

}

grade.addEventListener("click", e => {

    const botao = e.target.closest("button[data-dia]");

    if (!botao) return;

    diaEscolhido = diaEscolhido === botao.dataset.dia
        ? ""
        : botao.dataset.dia;

    categoria = "todas";

    marcarFiltros();

    calendario();

    listar();

    if (diaEscolhido) {

        document.getElementById("lista-oportunidades").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

});

avisoData.addEventListener("click", e => {

    if (e.target.id !== "limpar-data") return;

    diaEscolhido = "";

    calendario();

    listar();

});

botoes.forEach(botao => {

    botao.addEventListener("click", () => {

        categoria = botao.dataset.cat;

        diaEscolhido = "";

        marcarFiltros();

        calendario();

        listar();

    });

});

document.getElementById("antes").addEventListener("click", () => {

    mes.setMonth(mes.getMonth() - 1);

    calendario();

});


document.getElementById("depois").addEventListener("click", () => {

    mes.setMonth(mes.getMonth() + 1);

    calendario();

});

calendario();

listar();

mostrarDestaque();
