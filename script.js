const buttons = document.querySelectorAll(".page-button");
const content = document.querySelector(".page-content");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const page = button.dataset.page;
        const pageName = `page ${page}`;

        buttons.forEach(item => {
            item.classList.toggle("active", item === button);
            if (item === button) {
                item.setAttribute("aria-current", "page");
            } else {
                item.removeAttribute("aria-current");
            }
        });

        document.title = `${pageName} - information`;
        content.innerHTML = `<h1>${pageName}</h1>`;
        content.style.animation = "none";
        content.offsetHeight;
        content.style.animation = "";
    });
});
