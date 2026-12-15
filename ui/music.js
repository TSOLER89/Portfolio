// Play/pause control based on 90f1476. The audio element persists outside #app.
export function initMusic() {
    const music = document.getElementById("bgMusic");
    const button = document.getElementById("musicToggle");
    const status = document.getElementById("musicStatus");
    if (!music || !button || !status) return;
    const text = button.querySelector("[data-music-label]");

    function syncState() {
        const playing = !music.paused && !music.ended && !music.error;
        const label = playing ? "Pausa musik" : "Spela musik";
        button.classList.toggle("playing", playing);
        button.setAttribute("aria-pressed", String(playing));
        button.setAttribute("aria-label", label);
        if (text) text.textContent = label;
    }

    for (const event of ["playing", "pause", "ended", "error"]) {
        music.addEventListener(event, syncState);
    }
    music.addEventListener("error", () => {
        status.textContent = "Bakgrundsmusiken kunde inte spelas. Försök igen senare.";
    });

    button.addEventListener("click", async () => {
        status.textContent = "";
        if (!music.paused) {
            music.pause();
            syncState();
            return;
        }
        button.disabled = true;
        button.setAttribute("aria-busy", "true");
        try {
            await music.play();
        } catch {
            status.textContent = "Bakgrundsmusiken kunde inte startas. Försök igen.";
        } finally {
            button.disabled = false;
            button.removeAttribute("aria-busy");
            syncState();
        }
    });
    syncState();
}
