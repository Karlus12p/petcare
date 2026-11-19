
// =========================================================
// MENU HAMBURGUER
// =========================================================

const botaoMenu = document.querySelector("#btn-menu");
const menu = document.querySelector(".nav");

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
        menu.classList.toggle("ativo");
    });

    // Fecha o menu ao clicar em um link
    const linksDoMenu = document.querySelectorAll(".nav a");

    linksDoMenu.forEach(function (link) {
        link.addEventListener("click", function () {
            menu.classList.remove("ativo");
        });
    });
}


// =========================================================
// FORMULARIO DE CONTATO PETCARE
// =========================================================

const formContato = document.querySelector("#form-contato");
const avisoForm = document.querySelector("#form-aviso");

if (formContato && avisoForm) {

    formContato.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const nome = document.querySelector("#nome").value;

        avisoForm.textContent =
            `Obrigado, ${nome}! A equipe PetCare agradece seu contato. Em breve retornaremos!`;

        formContato.reset();
    });

}


// =========================================================
// ANO AUTOMATICO NO RODAPE
// =========================================================

const campoAno = document.querySelector("#ano");

if (campoAno) {
    const anoAtual = new Date().getFullYear();
    campoAno.textContent = anoAtual;
}
