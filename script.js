const buttons = document.querySelectorAll(".page-button");
const content = document.querySelector(".page-content");
const pageNames = {
    1: "Home",
    2: "Information",
    3: "page 3",
    4: "page 4",
    5: "Vents"
};

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const pageName = pageNames[button.dataset.page];

        buttons.forEach(item => {
            item.classList.toggle("active", item === button);
            if (item === button) {
                item.setAttribute("aria-current", "page");
            } else {
                item.removeAttribute("aria-current");
            }
        });

        document.title = `${pageName} -`;
        const page = document.querySelector(".content");
        page.classList.remove("page-changing");
        void page.offsetWidth;
        page.classList.add("page-changing");
        content.innerHTML = `<h1>${pageName}</h1>`;
    });
});
