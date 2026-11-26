// Laster handlekurven fra localStorage
// Denne siden har ikke script.js, så vi henter handlekurv-arrayet her
// JSON.parse gjør om tekststrengen tilbake til et array
// Hvis ingenting er lagret ennå, starter vi med et tomt array
let handlekurv = JSON.parse(localStorage.getItem("handlekurv")) || [];

// Henter HTML-elementene vi skal fylle med innhold
const produContainer = document.getElementById("Produ");
const totalContainer = document.getElementById("totalPris");

// VISER PRODUKTENE I HANDLEKURVEN
        
// Starter totalprisen på 0
let total = 0;

// Hvis handlekurven er tom, viser vi en melding
if (handlekurv.length === 0) {
    produContainer.innerHTML = "<p>Handlekurven er tom.</p>";
} else {
    // Går gjennom alle produktene i handlekurven
    for (let produkt of handlekurv) {

        // Viser hvert produkt på nettsiden
        produContainer.innerHTML += `
            <div class="Produkt2">
                <h2>${produkt.navn}</h2>
                <img src="${produkt.bilde}" alt="${produkt.navn}">
                <p>Pris: ${produkt.pris} kr</p>
            </div>
        `;

        // Legger prisen til totalprisen
        total += Number(produkt.pris);
    }

    // Viser totalprisen nederst
    totalContainer.innerHTML = `
        <p><strong>Totalt: ${total} kr</strong></p>
    `;
}
