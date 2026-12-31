
const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "☀ Modo claro";

    } else {

        themeToggle.textContent = "☾ Modo escuro";

    }

}

if (themeToggle) {
    updateThemeButton();
}

if (themeToggle) {

    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("theme", "dark");

        } else {

            localStorage.setItem("theme", "light");

        }

        updateThemeButton();

    });

}