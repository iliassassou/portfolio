const apiForm = document.querySelector("#api-form"); // HTML-elementen ophalen
const apiInput = document.querySelector("#api-input");
const apiMelding = document.querySelector("#api-melding");
const apiLijst = document.querySelector("#api-lijst");
const apiSjabloon = document.querySelector("#api-sjabloon");

function zoekDns(domein) { // Functie om het IP-adres van een domein op te zoeken
    apiLijst.innerHTML = "";
    apiMelding.textContent = "Even geduld…";

    const schoonDomein = domein.trim();

    fetch(`https://dns.google/resolve?name=${encodeURIComponent(schoonDomein)}&type=A`)
        .then(response => {
            if (!response.ok) throw new Error(response.status);
            return response.json();
        })
        .then(result => {
            if (!result.Answer) { // Controleren of er resultaten zijn gevonden
                apiMelding.textContent = `Geen DNS-records gevonden voor "${schoonDomein}".`;
                return;
            }

            apiMelding.textContent = "";

            for (const record of result.Answer) { // Elk resultaat tonen met de template
                const kaart = apiSjabloon.content.cloneNode(true);
                kaart.querySelector('[data-veld="name"]').textContent = record.name;
                kaart.querySelector('[data-veld="data"]').textContent = record.data;
                apiLijst.append(kaart);
            }
        })
        .catch(() => {
            apiMelding.textContent = "Het ophalen van de DNS-gegevens is mislukt.";
        });
}

apiForm.addEventListener("submit", (event) => { // Formulier verzenden zonder de pagina te herladen
    event.preventDefault();
    zoekDns(apiInput.value);
});

zoekDns("google.com");
