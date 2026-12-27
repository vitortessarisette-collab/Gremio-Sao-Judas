
/* =========================
   MODO CLARO E ESCURO
========================= */

// Encontra o botão de mudar o tema
const themeToggle = document.getElementById("theme-toggle");

// Verifica se existe uma preferência salva
const savedTheme = localStorage.getItem("theme");

// Aplica o tema salvo quando a página abre
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}


// =========================
// ATUALIZAR BOTÃO
// =========================

function updateThemeButton() {

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "☀ Modo claro";

    } else {

        themeToggle.textContent = "☾ Modo escuro";

    }

}


// Atualiza o botão ao abrir a página
if (themeToggle) {
    updateThemeButton();
}


// =========================
// ALTERNAR TEMA
// =========================

if (themeToggle) {

    themeToggle.addEventListener("click", function() {

        // Alterna entre claro e escuro
        document.body.classList.toggle("dark-mode");

        // Salva a preferência do usuário
        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("theme", "dark");

        } else {

            localStorage.setItem("theme", "light");

        }

        // Atualiza o texto do botão
        updateThemeButton();

    });

}
