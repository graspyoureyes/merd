const page = document.body.dataset.page;
const buttons = document.querySelectorAll(".page-button");

buttons.forEach(button => {
    if (button.dataset.page === page) {
        button.classList.add("active");
        button.setAttribute("aria-current", "page");
    }
});
