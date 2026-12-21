const $=id=>document.getElementById(id);

window.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".tab").forEach(button => {
        button.addEventListener("click", function () {
            document.querySelectorAll(".tab, .panel").forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

            const panel = document.getElementById(this.dataset.tab);

            if (panel) {
                panel.classList.add("active");
            }
        });
    });
});
