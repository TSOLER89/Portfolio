// Free flight and edge bounces based on 42239e3; one time-based animation loop.
// Colored technology SVGs: devicons/devicon v2.16.0 (icons/), plus a purple copy of the existing GitHub SVG.
// Modern .NET artwork: github.com/dotnet/brand, logo/dotnet-logo.svg.
export function createFloatingLogos(hero) {
    const layer = hero.querySelector(".floating-logos");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const names = ["dotnet", "typescript", "csharp", "react", "sqlserver", "javascript", "html", "github-color"];
    const logos = names.map(name => {
        const image = document.createElement("img");
        image.src = `Assets/Photos/${name}.svg`;
        image.alt = "";
        image.draggable = false;
        image.className = "floating-logo";
        layer.appendChild(image);
        const direction = () => Math.random() < 0.5 ? -1 : 1;
        return { image, x: Math.random(), y: Math.random(), initialized: false,
            scale: 0.8 + Math.random() * 0.4,
            vx: direction() * (18 + Math.random() * 24),
            vy: direction() * (14 + Math.random() * 22),
            phase: Math.random() * Math.PI * 2, visible: false };
    });
    let frame = null;
    let disposed = false;
    let previousTime = null;
    let elapsed = 0;
    let width = 0;
    let height = 0;
    let speedFactor = 1;
    let textAreas = [];

    function measureText(bounds) {
        textAreas = [];
        const range = document.createRange();
        hero.querySelectorAll(".hero-content h1, .hero-content p, .hero-content a, .hero-tech span, .portrait-caption").forEach(element => {
            range.selectNodeContents(element);
            for (const rect of range.getClientRects()) {
                if (!rect.width || !rect.height) continue;
                textAreas.push({ left: rect.left - bounds.left, right: rect.right - bounds.left,
                    top: rect.top - bounds.top, bottom: rect.bottom - bounds.top });
            }
        });
    }

    function layout() {
        if (disposed) return;
        const bounds = hero.getBoundingClientRect();
        measureText(bounds);
        if (bounds.width === width && bounds.height === height) {
            paint();
            return;
        }
        const compact = bounds.width < 768;
        const count = bounds.width < 480 ? 3 : compact ? 5 : 8;
        speedFactor = compact ? 0.65 : 1;
        logos.forEach((logo, index) => {
            // Preserve relative positions when the section changes size.
            const relativeX = logo.initialized ? logo.x / (width || 1) : logo.x;
            const relativeY = logo.initialized ? logo.y / (height || 1) : logo.y;
            logo.size = (compact ? 28 : 42) * logo.scale;
            // Keep the entire rotated SVG inside the hero at each edge.
            logo.margin = logo.size * 0.1;
            logo.maxX = Math.max(0, bounds.width - logo.size - 2 * logo.margin);
            logo.maxY = Math.max(0, bounds.height - logo.size - 2 * logo.margin);
            logo.x = Math.min(logo.maxX, Math.max(0, relativeX * bounds.width));
            logo.y = Math.min(logo.maxY, Math.max(0, relativeY * bounds.height));
            logo.initialized = true;
            logo.visible = index < count && logo.maxX > 0 && logo.maxY > 0;
            logo.image.hidden = !logo.visible;
            // Shrink only the artwork so the existing flight paths and bounces stay unchanged.
            logo.image.style.width = `${logo.size * 0.8}px`;
            logo.image.style.height = `${logo.size * 0.8}px`;
        });
        width = bounds.width;
        height = bounds.height;
        paint();
    }

    function paint() {
        for (const logo of logos) {
            if (!logo.visible) continue;
            const rotation = reducedMotion.matches ? 0 : 8 * Math.sin(elapsed * 0.25 + logo.phase);
            logo.image.style.transform = `translate3d(${logo.x + logo.margin}px, ${logo.y + logo.margin}px, 0) rotate(${rotation}deg)`;
            const x = logo.x + logo.margin;
            const y = logo.y + logo.margin;
            // Include the rotated artwork's extent and begin fading before reaching text.
            const extent = logo.size * 0.8;
            const padding = extent * 0.1;
            let distance = 24;
            for (const area of textAreas) {
                const dx = Math.max(area.left - (x + extent + padding), x - padding - area.right, 0);
                const dy = Math.max(area.top - (y + extent + padding), y - padding - area.bottom, 0);
                distance = Math.min(distance, Math.hypot(dx, dy));
                if (distance === 0) break;
            }
            const proximity = distance / 24;
            const fade = proximity * proximity * (3 - 2 * proximity);
            logo.image.style.opacity = String(0.08 + 0.2 * fade);
        }
    }

    function advance(logo, axis, velocity, limit, seconds) {
        logo[axis] += logo[velocity] * seconds * speedFactor;
        // Reflect the overshoot rather than sticking to the edge for a frame.
        if (logo[axis] < 0) {
            logo[axis] = -logo[axis];
            logo[velocity] = Math.abs(logo[velocity]);
        } else if (logo[axis] > logo[limit]) {
            logo[axis] = 2 * logo[limit] - logo[axis];
            logo[velocity] = -Math.abs(logo[velocity]);
        }
        logo[axis] = Math.max(0, Math.min(logo[limit], logo[axis]));
    }

    function animate(time) {
        frame = null;
        if (disposed || !hero.isConnected) return;
        const seconds = previousTime === null ? 0 : Math.min((time - previousTime) / 1000, 0.1);
        previousTime = time;
        elapsed += seconds;
        for (const logo of logos) {
            if (!logo.visible) continue;
            advance(logo, "x", "vx", "maxX", seconds);
            advance(logo, "y", "vy", "maxY", seconds);
        }
        paint();
        frame = requestAnimationFrame(animate);
    }

    function syncMotion() {
        if (frame !== null) cancelAnimationFrame(frame);
        frame = null;
        previousTime = null;
        paint();
        if (!disposed && !reducedMotion.matches && !document.hidden) frame = requestAnimationFrame(animate);
    }

    const observer = new ResizeObserver(layout);
    observer.observe(hero);
    hero.querySelectorAll(".hero-content, .hero-image-wrapper").forEach(element => observer.observe(element));
    window.addEventListener("resize", layout);
    reducedMotion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncMotion);
    layout();
    syncMotion();

    return () => {
        disposed = true;
        if (frame !== null) cancelAnimationFrame(frame);
        observer.disconnect();
        window.removeEventListener("resize", layout);
        reducedMotion.removeEventListener("change", syncMotion);
        document.removeEventListener("visibilitychange", syncMotion);
        layer.replaceChildren();
    };
}
