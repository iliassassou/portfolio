const melding = document.querySelector("#melding");
const lijst = document.querySelector("#projecten-lijst");
const sjabloon = document.querySelector("#project-sjabloon");

fetch("json/projecten.json")
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP-fout! Status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        const projecten = data.projecten;

        if (!projecten || projecten.length === 0) {
            melding.textContent = "Er zijn momenteel geen projecten beschikbaar.";
            return;
        }

        melding.textContent = "";

        for (const project of projecten) {
            const kaart = sjabloon.content.cloneNode(true);

            const img = kaart.querySelector('[data-veld="afbeelding"]');
            img.src = project.afbeelding;
            img.alt = project.alt;

            kaart.querySelector('[data-veld="titel"]').textContent = project.titel;
            kaart.querySelector('[data-veld="samenvatting"]').textContent = project.samenvatting;
            kaart.querySelector('[data-veld="link"]').href = project.link;

            lijst.append(kaart);
        }
    })
    .catch(fout => {
        melding.textContent = "De projecten konden niet geladen worden. Probeer het later opnieuw.";
        console.error("Fout bij ophalen projecten:", fout);
    });
