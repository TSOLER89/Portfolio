import { createFloatingLogos } from "../ui/FloatingLogos.js";

export function renderHome() {
    document.getElementById("app").innerHTML = `
        <section class="hero"><div class="floating-logos" aria-hidden="true"></div><div class="hero-container">
            <div class="hero-content">
                <p class="hero-eyebrow">
                Systemutvecklare .NET · Linköping</p>
                <h1 class="hero-title">Tsoler Hayitian<span>
                Från kreativa idéer till meningsfulla lösningar.
                </span>
                </h1>
                <p class="hero-description">
              Jag brinner för teknik, kreativitet och utveckling. Med C#, .NET, React och TypeScript skapar jag digitala lösningar och utforskar hur AI, automatisering och modern teknik kan göra skillnad i människors vardag.
                </p>
                <p class="hero-subtext">
               Jag studerar till systemutvecklare .NET och har praktisk erfarenhet av fullstackutveckling från Consid. Jag tycker om att utforska nya tekniker, utmana mig själv och ser varje nytt projekt som en möjlighet att lära mig, skapa och utvecklas.</p>
                <aside class="lia-summary" aria-label="Career opportunities">
                    <p class="lia-summary-dates">Examen i Juni 2027</p>
                    <p class="lia-summary-title">.NET Developer | Fullstack | AI & Automation</p>
                    <p class="lia-summary-location">Öppen för traineeprogram, sommarpraktik och juniora utvecklarroller.</p>
                </aside>
                <div class="hero-actions"><a href="#projects" class="btn btn-primary" data-page="projects">Utforska mina projekt →
                </a>
                <a href="Assets/PDF/Tsoler-Hayitian-Fullstack.pdf?v=20261203" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                Läs mitt CV (PDF)
                </a>
                </div>
                <div class="hero-tech" aria-label="Centrala tekniker">
                <span>
                C# / .NET</span><span>React / TypeScript</span><span>SQL
                </span>
                <span>Umbraco</span>
                </div>
            </div>

            <div class="hero-image-wrapper"><img src="Assets/Photos/CvBild.jpg" alt="Porträtt av Tsoler Hayitian" class="hero-image" width="360" height="440">
            <p class="portrait-caption">
            Fullstack · Webb · Integrationer
            </p>
            </div>
        </div>
        </section>

        <section class="home-evidence" aria-labelledby="evidence-title">
            <div class="section-header"><p class="section-kicker">
            MIN UTVECKLINGSRESA
            </p>
            <h2 id="evidence-title">
            Det jag har lärt mig, byggt och utvecklat.
            </h2>
            </div>
            <div class="evidence-grid">
                <article><span class="evidence-number">01 / Kundprojekt
                </span>
                <h3>Fullstackutveckling på Consid</h3>
                <p>
                React, TypeScript och .NET 8 i STB Driftportal. API-integrationer, PDF-automatisering och dokumenthantering i SharePoint.
                </p>
                <a href="#about" data-page="about">Min erfarenhet →</a></article>
                <article><span class="evidence-number">02 / Applikationer
                </span>
                <h3>Från idé till färdig applikation</h3>
                <p>Genom mina egna projekt och utbildningen har jag utvecklat lösningar där jag kombinerar frontend, backend, databaser och API:er för att skapa en fungerande och användarvänlig helhet.
                </p>
                <a href="#projects" data-page="projects">
                Se projekten →
                </a>
                </article>
                <article>
                <span class="evidence-number">
                03 / CMS & webb
                </span>
                <h3>Där design möter funktionalitet</h3><p>Jag tycker om att kombinera teknik och kreativitet för att skapa användarvänliga digitala upplevelser. Genom arbetet med Umbraco, Razor och Sass har jag utvecklat mina kunskaper inom CMS, innehållsmodellering, responsiv design och UX.
                </p>
                <a href="#projects" data-page="projects">
                Se CMS-projektet →
                </a>
                </article>
            </div>
        </section>
        <section class="home-contact">
        <div>
        <p class="section-kicker">
        Med blicken mot framtiden
        </p>
        <p>I juni 2027 tar jag examen som systemutvecklare .NET. Jag ser fram emot att fortsätta min utvecklingsresa, fördjupa mina kunskaper inom systemutveckling, AI och automatisering och skapa lösningar som gör skillnad.

Jag hoppas hitta ett team där jag får bidra med mina idéer, lära mig av erfarna utvecklare och växa tillsammans med andra som delar mitt intresse för teknik.</p>
        </div>
        <a href="#contact" data-page="contact" class="btn btn-primary">
        Ta kontakt →
        </a>
        </section>
    `;
    return createFloatingLogos(document.querySelector("#app .hero"));
}
