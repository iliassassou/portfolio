const apiMelding = document.querySelector("#api-melding");
const apiLijst = document.querySelector("#api-lijst");
const apiSjabloon = document.querySelector("#api-sjabloon");

const apiUrl = "https://dns.google/resolve?name=ap.be&type=A";

fetch(apiUrl)
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP-fout! Status: ${response.status}`);
        }
        return response.json();
    })
    .then(result => {
        const antwoorden = result.Answer;


        if (!antwoorden || antwoorden.length === 0) {
            apiMelding.textContent = "Geen DNS-records gevonden.";
            return;
        }


        apiMelding.textContent = "";

        for (const record of antwoorden) {
            const kaart = apiSjabloon.content.cloneNode(true);

            kaart.querySelector('[data-veld="name"]').textContent = record.name;
            kaart.querySelector('[data-veld="data"]').textContent = record.data;

            apiLijst.append(kaart);
        }
    })
    .catch(fout => {

        apiMelding.textContent = "Het ophalen van de DNS-gegevens is mislukt.";
        console.error("Fout bij ophalen DNS API:", fout);
    });
