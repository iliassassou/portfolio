const menuItem = document.querySelector("#portfolio-menu-item");
const submenuKnop = document.querySelector("#submenu-knop");
const submenu = document.querySelector("#portfolio-submenu");

function openSubmenu() {
    submenu.classList.remove("hidden");
    submenuKnop.setAttribute("aria-expanded", "true");
}

function sluitSubmenu() {
    submenu.classList.add("hidden");
    submenuKnop.setAttribute("aria-expanded", "false");
}

if (submenuKnop && submenu) {

    submenuKnop.addEventListener("click", () => {
        const isOpen = submenuKnop.getAttribute("aria-expanded") === "true";
        if (isOpen) {
            sluitSubmenu();
        } else {
            openSubmenu();
        }
    });


    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && submenuKnop.getAttribute("aria-expanded") === "true") {
            sluitSubmenu();
            submenuKnop.focus();
        }
    });


    document.addEventListener("click", (event) => {
        if (!menuItem.contains(event.target)) {
            sluitSubmenu();
        }
    });


    menuItem.addEventListener("focusout", (event) => {
        if (!menuItem.contains(event.relatedTarget)) {
            sluitSubmenu();
        }
    });
}
