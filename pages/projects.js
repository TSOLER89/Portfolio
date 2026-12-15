export function renderProjects() {
    const app = document.getElementById("app");

    app.innerHTML = `
        <section class="projects-section">

            <!-- SIDHUVUD -->

            <div class="section-header projects-header">
                <p class="section-kicker">Portfolio</p>

                <h1>Mina projekt</h1>

                <p class="projects-intro">
                  Ett urval av projekt som speglar min tekniska och kreativa utveckling inom fullstack, webbutveckling, AI, mobilutveckling och interaktiva digitala upplevelser.
                </p>
            </div>


            <!-- ========================================
                 PÅGÅENDE PROJEKT
            ======================================== -->

            <section
                id="ongoingProjectsSection"
                class="project-group ongoing-projects"
            >

                <div class="project-group-heading">

                    <span class="project-group-icon ongoing-icon">
                        ◉
                    </span>

                    <div>
                        <p class="section-kicker">
                            Under utveckling
                        </p>

                        <h2>
                            Pågående projekt
                        </h2>
                    </div>

                </div>


                <div
                    id="ongoingProjects"
                    class="projects-container"
                ></div>

            </section>


            <!-- ========================================
                 UTVALDA PROJEKT
            ======================================== -->

            <section
                id="featuredProjectsSection"
                class="project-group"
            >

                <div class="project-group-heading">

                    <span class="project-group-icon">
                        ★
                    </span>

                    <div>
                        <p class="section-kicker">
                            Utvalt
                        </p>

                        <h2>
                            Utvalda projekt
                        </h2>
                    </div>

                </div>


                <div
                    id="featuredProjects"
                    class="projects-container"
                ></div>

            </section>


            <!-- ========================================
                 TIDIGARE PROJEKT
            ======================================== -->

            <section
                id="earlierProjectsSection"
                class="project-group earlier-projects"
            >

                <div class="project-group-heading">

                    <div>
                        <p class="section-kicker">
                            Arkiv
                        </p>

                        <h2>
                            Tidigare projekt
                        </h2>
                    </div>

                </div>


                <div
                    id="earlierProjects"
                    class="projects-container"
                ></div>

            </section>

        </section>
    `;


    const pageRoot = app.firstElementChild;
    fetch("Data/db.json")

        .then(response => {

            if (!response.ok) {
                throw new Error(
                    "Kunde inte läsa projektdata."
                );
            }

            return response.json();
        })


        .then(projects => {

            const featuredContainer =
                document.getElementById(
                    "featuredProjects"
                );

            const ongoingContainer =
                document.getElementById(
                    "ongoingProjects"
                );

            const earlierContainer =
                document.getElementById(
                    "earlierProjects"
                );


            const featuredSection =
                document.getElementById(
                    "featuredProjectsSection"
                );

            const ongoingSection =
                document.getElementById(
                    "ongoingProjectsSection"
                );

            const earlierSection =
                document.getElementById(
                    "earlierProjectsSection"
                );


            /* ========================================
               SORTERA PROJEKT
            ======================================== */

            if (!pageRoot.isConnected) return;
            const featuredProjects =
                projects.filter(
                    project =>
                        project.featured === true
                );


            const ongoingProjects =
                projects.filter(
                    project =>
                        project.status === "Pågående" &&
                        project.featured !== true
                );


            const earlierProjects =
                projects.filter(
                    project =>
                        project.featured !== true &&
                        project.status !== "Pågående"
                );


            /* ========================================
               UTVALDA
            ======================================== */

            featuredProjects.forEach(project => {

                featuredContainer.appendChild(
                    createProjectCard(
                        project,
                        "featured"
                    )
                );

            });


            /* ========================================
               PÅGÅENDE
            ======================================== */

            ongoingProjects.forEach(project => {

                ongoingContainer.appendChild(
                    createProjectCard(
                        project,
                        "ongoing"
                    )
                );

            });


            /* ========================================
               TIDIGARE
            ======================================== */

            earlierProjects.forEach(project => {

                earlierContainer.appendChild(
                    createProjectCard(
                        project,
                        "compact"
                    )
                );

            });


            /* Dölj tomma grupper */

            if (featuredProjects.length === 0) {
                featuredSection.style.display =
                    "none";
            }

            if (ongoingProjects.length === 0) {
                ongoingSection.style.display =
                    "none";
            }

            if (earlierProjects.length === 0) {
                earlierSection.style.display =
                    "none";
            }

        })


        .catch(error => {

            console.error(
                "Fel vid hämtning av projekt:",
                error
            );

            if (!pageRoot.isConnected) return;
            pageRoot.querySelector("#featuredProjects").innerHTML = `
                <p class="projects-error">
                    Kunde inte läsa in projekten just nu.
                </p>
            `;

        });
}


/* ========================================
   CREATE PROJECT CARD
======================================== */

function createProjectCard(
    project,
    variant
) {

    const card =
        document.createElement("article");


    card.classList.add(
        "project-card"
    );


    if (variant === "featured") {
        card.classList.add(
            "featured-project"
        );
    }


    if (variant === "ongoing") {
        card.classList.add(
            "ongoing-project-card"
        );
    }


    if (variant === "compact") {
        card.classList.add(
            "compact-project-card"
        );
    }


    /* ========================================
       IMAGE
    ======================================== */

    const screenshots = project.screenshots || [];
    const image = screenshots.length
        ? `<div class="project-gallery" aria-label="Skärmbilder från ${project.title}">
            ${screenshots.map(screenshot => `
                <figure class="project-screenshot${screenshot.portrait ? ' project-screenshot-mobile' : ''}">
                    <img src="${screenshot.src}" alt="${screenshot.alt}" width="${screenshot.width}" height="${screenshot.height}" loading="lazy" decoding="async">
                    <figcaption>${screenshot.caption}</figcaption>
                </figure>
            `).join('')}
        </div>`
        : project.image
            ? `
                <div class="project-image-wrapper${project.imageFit === 'contain' ? ' project-image-wrapper--contain' : ''}${project.imageFrame ? ' project-image-wrapper--framed' : ''}">

                    <img
                        src="${project.image}"
                        alt="${project.imageAlt || `Projektbild för ${project.title}`}"
                        class="project-image"
                        ${project.imageWidth && project.imageHeight ? `width="${project.imageWidth}" height="${project.imageHeight}"` : ''}
                        loading="lazy"
                    >

                </div>
            `
            : project.screenshotPending
                ? `<div class="project-image-wrapper" aria-hidden="true"></div>`
                : "";


    /* ========================================
       TECH TAGS
    ======================================== */

    const techTags =
        (project.tech || [])
            .map(item => `
                <span class="tag">
                    ${item}
                </span>
            `)
            .join("");


    /* ========================================
       TIDIGARE PROJEKT
       Mindre information
    ======================================== */

    if (variant === "compact") {

        return createCompactProjectCard(
            card,
            project,
            image,
            techTags
        );

    }


    /* ========================================
       FEATURED / ONGOING
    ======================================== */

    const highlights =
        (project.highlights || [])
            .map(item => `
                <li>
                    ${item}
                </li>
            `)
            .join("");


    const links =
        createProjectLinks(project);


    card.innerHTML = `

        ${image}


        <div class="project-card-content">


            <div class="project-card-top">

                <div class="project-badges">

                    ${
                        variant === "featured"
                            ? `
                                <span class="featured-badge">
                                    Utvalt projekt
                                </span>
                            `
                            : ""
                    }


                    ${
                        variant === "ongoing"
                            ? `
                                <span class="project-status-badge">
                                    Pågående
                                </span>
                            `
                            : ""
                    }

                </div>


                <span class="project-type">
                    ${project.type || "Projekt"}
                </span>

            </div>


            <h3>
                ${project.title}
            </h3>


            <p class="project-description">
                ${project.description || ""}
            </p>

            ${project.stage ? `<p class="project-stage">${project.stage}</p>` : ""}


            <div class="tags">
                ${techTags}
            </div>


            ${
                variant === "featured" &&
                project.value

                    ? `
                        <div class="project-value">

                            <h4>
                                Det här visar
                            </h4>

                            <p>
                                ${project.value}
                            </p>

                        </div>
                    `

                    : ""
            }


            ${
                variant === "featured" &&
                project.contribution

                    ? `
                        <div class="project-contribution">

                            <h4>
                                Mitt bidrag
                            </h4>

                            <p>
                                ${project.contribution}
                            </p>

                        </div>
                    `

                    : ""
            }


            ${
                variant === "featured" &&
                highlights

                    ? `
                        <ul class="highlights">
                            ${highlights}
                        </ul>
                    `

                    : ""
            }


            ${project.scopeNote ? `<p class="project-scope-note">${project.scopeNote}</p>` : ""}

            ${links}


        </div>
    `;


    return card;
}


/* ========================================
   COMPACT PROJECT CARD
======================================== */

function createCompactProjectCard(
    card,
    project,
    image,
    techTags
) {

    const githubLink =
        project.links?.github

            ? `
                <a
                    href="${project.links.github}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="compact-project-link"
                >
                    GitHub →
                </a>
            `

            : "";


    card.innerHTML = `

        ${image}


        <div class="project-card-content">


            <div class="compact-project-header">

                <span class="project-type">
                    ${project.type || "Projekt"}
                </span>


                <h3>
                    ${project.title}
                </h3>

            </div>


            <div class="tags compact-tags">
                ${techTags}
            </div>


            ${githubLink}


        </div>
    `;


    return card;
}


/* ========================================
   CREATE PROJECT LINKS
======================================== */

function createProjectLinks(project) {

    if (project.private === true) {
        return `
            <p class="project-stage">Privat projekt · Under utveckling</p>
        `;
    }

    const projectLinks = [];

    const links =
        project.links || {};


    /* Web / GitHub */

    if (links.github) {

        const githubLabel =
            links.backend ||
            links.mobile

                ? "Web GitHub"
                : "GitHub";


        projectLinks.push(`
            <a
                href="${links.github}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn"
            >
                ${githubLabel}
            </a>
        `);

    }


    /* API */

    if (links.backend) {

        projectLinks.push(`
            <a
                href="${links.backend}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-secondary"
            >
                API GitHub
            </a>
        `);

    }


    /* Mobile */

    if (links.mobile) {

        projectLinks.push(`
            <a
                href="${links.mobile}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-secondary"
            >
                Mobile GitHub
            </a>
        `);

    }


    /* Live */

    if (links.live) {

        projectLinks.push(`
            <a
                href="${links.live}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-secondary"
            >
                Live-demo
            </a>
        `);

    }


    if (projectLinks.length === 0) {
        return "";
    }


    return `
        <div class="project-links">
            ${projectLinks.join("")}
        </div>
    `;
}
