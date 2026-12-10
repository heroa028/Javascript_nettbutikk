// Henter HTML-elementene vi skal bruke
const container = document.getElementById("Galleri");
const sokefelt = document.getElementById("sokefelt");
const produContainer = document.getElementById("Produ");

// Laster handlekurven fra localStorage (slik at den huskes mellom sider)
// JSON.parse gjør om tekststrengen tilbake til et array
// Hvis ingenting er lagret ennå, starter vi med et tomt array
let handlekurv = JSON.parse(localStorage.getItem("handlekurv")) || [];

// FUNKSJON SOM VISER PRODUKTER I GALLERIET (brukes både ved oppstart og ved søk)
function visProdukter(liste) {
  // Tømmer galleriet før vi legger inn produktene på nytt
  container.innerHTML = "";

  // Går gjennom hvert produkt i listen som ble sendt inn
  for (let produkt of liste) {
    container.innerHTML += `
        <div class="Produkt">
            <h2>${produkt.navn}</h2>
            <img src="${produkt.bilde}" alt="${produkt.navn}">
            <p>Pris: ${produkt.pris} kr</p>
            <p>★★★☆☆ 3.1 (64)</p>
            <button class="kjopKnapp" data-id="${produkt.id}">
                Legg til i handlekurven
            </button>
        </div>
    `;
  }

  // Finner kjøpsknappene på nytt hver gang produktene vises (viktig etter søk!)
  const knapper = document.querySelectorAll(".kjopKnapp");

  // Legger til en funksjon når noen trykker på en kjøpsknapp
  knapper.forEach((knapp) => {
    knapp.addEventListener("click", () => {
      // Henter ID-en til produktet
      let id = Number(knapp.dataset.id);

      // Finner produktet
      let valgtProdukt = produkter.find((produkt) => produkt.id === id);

      // Legger produktet til i handlekurven
      handlekurv.push(valgtProdukt);

      // Lagrer handlekurven i localStorage så den huskes når man bytter side
      // JSON.stringify gjør om arrayet til en tekststreng som kan lagres
      localStorage.setItem("handlekurv", JSON.stringify(handlekurv));

      // Oppdaterer antallet produkter
      oppdaterAntall();

      // Viser handlekurven hvis vi er på en side som har produContainer
      if (produContainer) {
        visHandlekurv();
      }

      console.log("Valgt produkt id:" + valgtProdukt.id);
      console.log("Du valgte:", valgtProdukt.navn);
    });
  });
}

// Viser alle produktene når siden åpnes, og oppdaterer antall i handlekurven
visProdukter(produkter);
oppdaterAntall();

// SØKEFUNKSJON - kjører hver gang brukeren skriver eller sletter i søkefeltet
sokefelt.addEventListener("input", () => {
  // Gjør søket om til små bokstaver så store/små bokstaver ikke spiller noen rolle
  let sok = sokefelt.value.toLowerCase();

  // Filtrerer ut produktene der produktnavnet inneholder søketeksten
  let resultat = produkter.filter((produkt) =>
    produkt.navn.toLowerCase().includes(sok)
  );

  // Viser en melding hvis ingen produkter passer, ellers vises treffene
  if (resultat.length === 0) {
    container.innerHTML = '<p style="color: white;">Ingen produkter funnet.</p>';
  } else {
    visProdukter(resultat);
  }
});

// OPPDATERER ANTALET PRODUKTER I HANDLEKURVEN

function oppdaterAntall() {
  document.getElementById("antallKurv").textContent = handlekurv.length;
}

// VISER PRODUKTENE I HANDLEKURVEN

function visHandlekurv() {
  // Henter HTML-elementene
  produContainer.innerHTML = "";
  const totalContainer = document.getElementById("totalPris");

  // Starter totalprisen på 0
  let total = 0;

  // Går gjennom alle produktene i handlekurven
  for (let produkt of handlekurv) {
    // Viser produktet på nettsiden
    produContainer.innerHTML += `
            <div class="Produkt">
                <h2>${produkt.navn}</h2>
                <img src="${produkt.bilde}" alt="${produkt.navn}">
                <p>Pris: ${produkt.pris} kr</p>
            </div>
        `;

    // Legger sammen prisene
    total += Number(produkt.pris);
  }

  // Viser totalprisen
  totalContainer.innerHTML = `
        <p><strong>Totalt: ${total} kr</strong></p>
    `;
}

// HENTER KNAPPENE OG POPUP-VINDUET (hvis de finnes på siden)

const kurvPopup = document.getElementById("kurvPopup");
const kurvKnapp = document.getElementById("kurvKnapp");
const lukkKurv = document.getElementById("lukkKurv");

// ÅPNER HANDLEKURVEN NÅR MAN TRYKKER PÅ KNAPPEN

if (kurvKnapp && kurvPopup) {
  kurvKnapp.addEventListener("click", () => {
    // Viser oppdatert innhold i handlekurven
    visHandlekurv();

    // Åpner popup-vinduet
    kurvPopup.style.display = "flex";
  });
}

// LUKKER HANDLEKURVEN NÅR MAN TRYKKER PÅ LUKK

if (lukkKurv && kurvPopup) {
  lukkKurv.addEventListener("click", () => {
    // Skjuler popup-vindueta
    kurvPopup.style.display = "none";
  });
}
