import { initRouter } from "./router.js";
import { initMobileMenu } from "./ui/mobileMenu.js";
import { initMusic } from "./ui/music.js";

document.addEventListener("DOMContentLoaded", () => {
    initRouter();
    initMobileMenu();
    initMusic();
});
