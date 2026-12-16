
let symbole = [
    "🎄", "🎅", "🎁", "❄️",
    "⛄", "🔔", "🕯️", "🍪"
];

let karty = [];
let pierwszaKarta = null;
let drugaKarta = null;

let ruchy = 0;
let znalezione = 0;
let czas = 0;

let blokada = false;
let licznik = null;
let uruchomiony = false;

function pomieszaj(tablica) {
    return tablica.sort(function() {
        return Math.random() - 0.5;
    });
}

function nowaGra() {
    clearInterval(licznik);

    ruchy = 0;
    znalezione = 0;
    czas = 0;

    pierwszaKarta = null;
    drugaKarta = null;

    blokada = false;
    uruchomiony = false;

    document.getElementById("ruchy").textContent = "0";
    document.getElementById("pary").textContent = "0 / 8";
    document.getElementById("czas").textContent = "00:00";

    document.getElementById("wygrana").style.display = "none";

    karty = pomieszaj([...symbole, ...symbole]);

    let plansza = document.getElementById("plansza");
    plansza.innerHTML = "";

    karty.forEach(function(symbol, index) {
        let karta = document.createElement("button");

        karta.className = "karta";
        karta.textContent = "❄";
        karta.dataset.symbol = symbol;

        karta.onclick = function() {
            odkryjKarte(karta);
        };

        plansza.appendChild(karta);
    });
}

function startCzasu() {
    if (uruchomiony) {
        return;
    }

    uruchomiony = true;

    licznik = setInterval(function() {
        czas++;

        let minuty = Math.floor(czas / 60);
        let sekundy = czas % 60;

        document.getElementById("czas").textContent =
            String(minuty).padStart(2, "0") + ":" +
            String(sekundy).padStart(2, "0");

    }, 1000);
}

function odkryjKarte(karta) {
    if (
        blokada ||
        karta === pierwszaKarta ||
        karta.classList.contains("znaleziona") ||
        karta.classList.contains("odkryta")
    ) {
        return;
    }

    startCzasu();

    karta.textContent = karta.dataset.symbol;
    karta.classList.add("odkryta");

    if (pierwszaKarta === null) {
        pierwszaKarta = karta;
        return;
    }

    drugaKarta = karta;
    ruchy++;

    document.getElementById("ruchy").textContent = ruchy;

    sprawdzPary();
}

function sprawdzPary() {
    if (pierwszaKarta.dataset.symbol === drugaKarta.dataset.symbol) {

        pierwszaKarta.classList.add("znaleziona");
        drugaKarta.classList.add("znaleziona");

        pierwszaKarta.classList.remove("odkryta");
        drugaKarta.classList.remove("odkryta");

        znalezione++;

        document.getElementById("pary").textContent =
            znalezione + " / 8";

        pierwszaKarta = null;
        drugaKarta = null;

        if (znalezione === 8) {
            zakonczGre();
        }

    } else {
        blokada = true;

        setTimeout(function() {
            pierwszaKarta.textContent = "❄";
            drugaKarta.textContent = "❄";

            pierwszaKarta.classList.remove("odkryta");
            drugaKarta.classList.remove("odkryta");

            pierwszaKarta = null;
            drugaKarta = null;

            blokada = false;

        }, 1000);
    }
}

function zakonczGre() {
    clearInterval(licznik);

    document.getElementById("wynikKoncowy").textContent =
        "Liczba ruchów: " + ruchy +
        ". Twój czas: " +
        document.getElementById("czas").textContent;

    setTimeout(function() {
        document.getElementById("wygrana").style.display = "flex";
    }, 700);
}

nowaGra();
