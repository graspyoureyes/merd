const buttons = document.querySelectorAll(".page-button");
const content = document.querySelector(".page-content");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const page = button.dataset.page;

        buttons.forEach(item => {
            item.classList.toggle("active", item === button);
            if (item === button) {
                item.setAttribute("aria-current", "page");
            } else {
                item.removeAttribute("aria-current");
            }
        });

        content.innerHTML = `<span class="page-label">0${page} / 05</span><h1>page ${page}</h1>`;
        content.style.animation = "none";
        content.offsetHeight;
        content.style.animation = "";
    });
});
