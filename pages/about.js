export function renderAbout() {
   const skills = [
    [
        "Backend & databaser",
        "C#",
        ".NET / ASP.NET Core",
        "REST API",
        "JSON",
        "SQL Server",
        "Datamodellering",
        "Entity Framework Core"
    ],
    [
        "Frontend & mobil",
        "React",
        "TypeScript / JavaScript",
        "HTML / CSS",
        "React Native / Expo",
        "Blazor",
        "Vite"
    ],
    [
        "CMS & UX",
        "Umbraco CMS 17/18",
        "Razor",
        "Sass",
        "Innehållsmodellering",
        "Responsiv design",
        "UX / Användbarhet"
    ],
    [
        "AI & automatisering",
        "OpenAI API",
        "Ollama / Lokala språkmodeller",
        "Codex",
        "Claude Code",
        "AI-agenter",
        "Prompt Engineering",
        "PDF-automatisering"
    ],
    [
        "Testning & IT-säkerhet",
        "xUnit",
        "Moq",
        "Enhetstestning",
        "Integrationstestning",
        "Acceptanstestning",
        "Testplanering",
        "Code Coverage",
        "Clean Code",
        "Riskanalys",
        "Säker systemutveckling"
    ],
    [
        "Verktyg & arbetssätt",
        "Git / GitHub",
        "Azure DevOps / CI/CD",
        "Scrum / Kanban",
        "Pull Requests / Code Review",
        "Microsoft Graph",
        "SharePoint",
        "Felsökning"
    ]
];
    document.getElementById("app").innerHTML = `
        <section class="about-intro"><div class="about-text">
            <p class="section-kicker">
            Om mig
            </p>
            <h1>En kreativ själ med ett stort teknikintresse.
            </h1>

            <p class="about-lead">
            Hej! Jag heter Tsoler Hayitian och studerar till systemutvecklare .NET på TUC Yrkeshögskola i Linköping, med examen i juni 2027.
            </p>
            <p>

Jag har alltid uppskattat kreativitet och skapande, och inom programmering har jag hittat ett nytt sätt att uttrycka det. Jag fascineras av hur teknik fungerar, hur olika system samverkar och hur en enkel idé kan utvecklas till något som skapar värde för andra.

Det som driver mig är möjligheten att ständigt lära mig något nytt, lösa problem och utforska framtidens teknik, särskilt inom AI, automatisering och digitalisering.
            </p>

            <div class="hero-actions">
            <a class="btn btn-primary" href="Assets/PDF/Tsoler-Hayitian-Fullstack.pdf?v=20261203" target="_blank" rel="noopener noreferrer">Läs mitt CV (PDF)</a><a class="btn btn-secondary" href="#contact" data-page="contact">
            Kontakta mig
                </a>
             </div>
            </div>
        </section>

       <section class="experience-section">
    <div class="section-header">
        <p class="section-kicker">ERFARENHETER</p>
        <h2>Erfarenheter som formar mig som utvecklare.</h2>
    </div>

    <article class="experience-card"
             aria-label="Kommande LIA 2 på VårdAccess i Linköping">

        <div class="experience-card-header">
            <div>
                <p class="experience-company">
                    VårdAccess · Linköping
                </p>

                <h3>Systemutvecklare / Fullstackutvecklare · LIA 2</h3>

                <span class="experience-status">
                    Kommande praktik
                </span>
            </div>

            <span class="experience-date">
                December 2026 – Maj 2027
            </span>
        </div>

        <p class="experience-description">
            Under min andra praktikperiod kommer jag att arbeta med digitalisering och automatisering inom vården. Jag ser fram emot att utveckla digitala lösningar som förenklar administrativa processer och underlättar personalens vardag, samtidigt som jag får fördjupa mina tekniska kunskaper.
        </p>

    </article>
<article class="experience-card">
    <div class="experience-card-header">
        <div>
            <p class="experience-company">
                Consid · Linköping
            </p>

            <h3>Fullstackutvecklare / Systemutvecklare · LIA 1</h3>

            <p class="experience-project">
                STB Driftportal
            </p>
        </div>

        <span class="experience-date">
            Mars – Maj 2026
        </span>
    </div>

    <p class="experience-description">
        Under min första praktikperiod på Consid fick jag möjlighet
        att omsätta mina kunskaper i ett verkligt kundprojekt.
        Jag arbetade med utvecklingen av STB Driftportal,
        ett verksamhetssystem för projektstyrning och
        dokumenthantering inom byggbranschen.

        Praktiken gav mig värdefull erfarenhet av fullstackutveckling,
        problemlösning och samarbete i ett professionellt utvecklingsteam.
    </p>

    <div class="experience-grid">
        <div class="experience-column">
            <h4>Mitt arbete och mina bidrag</h4>

            <ul>
                <li>
                    Utvecklade nya funktioner i både frontend och backend.
                </li>
                <li>
                    Utvecklade automatiserad PDF-generering.
                </li>
                <li>
                    Arbetade med API-integrationer och automatisering
                    av dokumentflöden i SharePoint.
                </li>
                <li>
                    Utvecklade funktioner för bilduppladdning,
                    QR-koder och arkivering.
                </li>
                <li>
                    Deltog i kundmöten och utvecklade lösningar
                    utifrån verksamhetens behov.
                </li>
                <li>
                    Arbetade agilt med Git, pull requests,
                    kodgranskning och felsökning.
                </li>
            </ul>
        </div>

        <div class="experience-column">
            <h4>Teknik och verktyg</h4>

            <div class="experience-tech">
                ${[
                    "React",
                    "TypeScript",
                    "C#",
                    ".NET 8",
                    "Entity Framework Core",
                    "SQL Server",
                    "REST API",
                    "Microsoft Graph",
                    "SharePoint",
                    "Puppeteer",
                    "Git",
                    "GitHub",
                    "Azure"
                ].map(s => `<span>${s}</span>`).join("")}
            </div>
        </div>
    </div>
</article>
            </article>
        </section>
        <section class="skills-section" id="skills">
        <div class="section-header">
        <p class="section-kicker">
        Teknik & arbetssätt
        </p>
        <h2>
        Min tekniska verktygslåda.
        </h2>
        <p>Min tekniska verktygslåda växer ständigt genom utbildning, praktik och egna projekt.</p>
        </div>
        <div class="skills-grid">${skills.map(([title, ...tags]) => `<article class="skill-category"><h3>${title}</h3>
        <div class="skill-tags">${tags.map(s => `<span>${s}</span>`).join("")}</div></article>`).join("")}
        </div>
        </section>
        <section class="experience-section"><div class="section-header">
        <p class="section-kicker">
        Bakgrund
        </p>
        <h2>Erfarenheter som jag idag tar med mig in i rollen som systemutvecklare.</h2>
        </div>
        <div class="background-grid">
        <article>
        <h3>Administration & kundkontakt</h3>
        <p>Administrativ assistent på CJUVEL by Christian (2022–2025) och allmän assistent på ARCA (2013–2017). Genom mina tidigare roller har jag utvecklat min förmåga att arbeta strukturerat, ta ansvar och förstå människors olika behov.</p>
        </article>
        <article>
        <h3>Samarbete & kommunikation</h3>
        <p>Som volontär och danslärare på Sensus (2022–2023) fick jag kombinera min kreativitet med pedagogik och ledarskap. Att planera lektioner, inspirera barn och förbereda scenframträdanden utvecklade min förmåga att kommunicera, samarbeta och anpassa mig till olika människor.
        </p>
        </article>
<div class="language-section">
    <h3>Språk & kommunikation</h3>

    <p>
        Att kunna kommunicera på flera språk har gett mig
        en bredare kulturell förståelse och en förmåga
        att möta människor med olika bakgrunder och perspektiv.
    </p>

    <div class="language-tags">
        <span>Armeniska · Modersmål</span>
        <span>Svenska · Flytande</span>
        <span>Engelska · Goda kunskaper</span>
        <span>Arabiska · Medelnivå</span>
        <span>Turkiska · Medelnivå</span>
    </div>
</div>
</section>
        <section class="about-hobbies" aria-labelledby="hobbies-title">
            <div class="section-header">
                <p class="section-kicker">Fritid & intressen</p>
                <h2 id="hobbies-title">
                Det som ger mig energi.
                </h2>
                <p>Kreativitet är en stor del av mitt liv, även utanför programmeringen. Musik, dans och träning är några av de intressen som inspirerar mig och får mig att må bra.</p>
            </div>
            <div class="hobbies-grid">
                <article class="hobby-card">
                    <span class="hobby-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" focusable="false"><path d="M16 3v11.2a3.2 3.2 0 1 0 2 2.97V7h4V3h-6Z"/></svg></span>
                    <div>
                    <h3>Musik</h3>
                    <p>Musik är en stor inspirationskälla för mig och väcker min kreativitet. Jag fascineras även av hur musik och teknik kan kombineras.
                    </p>
                    </div>
                </article>
                <article class="hobby-card">
                    <span class="hobby-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" focusable="false"><path d="M14.5 4.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-5.2 5.1 2.4-1.4 1.6 2.3 2.8 1.4-.9 1.8-3.3-1.6-.9-1.3-.8 3 2.1 2.1V21H10v-4.1l-2.5-2.5a2 2 0 0 1-.5-1.9l1-4.8 1.3 1.9Z"/></svg></span>
                    <div>
                    <h3>Dans</h3>
                    <p>Dans är för mig ett sätt att uttrycka känslor, vara kreativ och njuta av rörelse.</p>
                    </div>
                </article>
                <article class="hobby-card">
                    <span class="hobby-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" focusable="false"><path d="M2 10h3v4H2v-4Zm17 0h3v4h-3v-4ZM6 8h2v8H6V8Zm10 0h2v8h-2V8ZM9 11h6v2H9v-2Z"/>
                    </svg>
                    </span>
                    <div>
                    <h3>Träning</h3>
                    <p>Jag uppskattar att hålla mig aktiv, utmana mig själv och skapa en hälsosam balans i vardagen.</p>
                    </div>
                </article>
            </div>
        </section>
    `;
}
