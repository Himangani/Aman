// Get all menu items
const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(item => {
    const link = item.querySelector("a");
    const megaMenu = item.querySelector(".mega-menu");

    if (megaMenu) {
        link.addEventListener("click", function (e) {
            e.preventDefault(); // Prevent page jump

            // Close other open menus
            document.querySelectorAll(".mega-menu").forEach(menu => {
                if (menu !== megaMenu) {
                    menu.classList.remove("active");
                }
            });

            // Toggle current menu
            megaMenu.classList.toggle("active");
        });
    }
});

// Close menu when clicking outside
document.addEventListener("click", function (e) {
    if (!e.target.closest(".menu-item")) {
        document.querySelectorAll(".mega-menu").forEach(menu => {
            menu.classList.remove("active");
        });
    }
});
