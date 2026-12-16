
/* ODLICZANIE */

function odliczanie() {
    let dzisiaj = new Date();
    let swieta = new Date(dzisiaj.getFullYear(), 11, 24);

    if (dzisiaj > swieta) {
        swieta = new Date(dzisiaj.getFullYear() + 1, 11, 24);
    }

    let dni = Math.ceil((swieta - dzisiaj) / 86400000);

    let element = document.getElementById("odliczanie");

    if (element) {
        element.textContent = "Do Wigilii pozostało: " + dni + " dni!";
    }
}

odliczanie();


/* GALERIA */

let zdjecia = document.querySelectorAll(".galeria img");

zdjecia.forEach(function(zdjecie) {
    zdjecie.onclick = function() {
        let podglad = document.getElementById("podglad");

        if (podglad) {
            podglad.style.display = "block";
            document.getElementById("duzeZdjecie").src = this.src;
        }
    };
});

function zamknijZdjecie() {
    let podglad = document.getElementById("podglad");

    if (podglad) {
        podglad.style.display = "none";
    }
}


/* FORMULARZ */

function wyslijWiadomosc(event) {
    event.preventDefault();

    let imie = document.getElementById("imie").value;

    document.getElementById("wynik").textContent =
        "Dziękujemy za wiadomość, " + imie + "!";

    document.querySelector("form").reset();
}


/* LAMPKI */

let header = document.querySelector("header");

if (header && !header.querySelector(".lampki")) {
    let lampki = document.createElement("div");
    lampki.className = "lampki";

    let kolory = [
        "#ff4055",
        "#ffd166",
        "#38d996",
        "#68b9ff",
        "#ff80bf",
        "#ffffff"
    ];

    for (let i = 0; i < 30; i++) {
        let lampka = document.createElement("div");

        lampka.className = "lampka";

        let kolor = kolory[i % kolory.length];

        lampka.style.setProperty("--kolor", kolor);
        lampka.style.setProperty(
            "--opoznienie",
            (Math.random() * 3) + "s"
        );

        lampki.appendChild(lampka);
    }

    header.appendChild(lampki);
}


/* PADAJACY SNIEG */

let liczbaPlatkow = 0;
let maksymalnaLiczbaPlatkow = 35;

function stworzSnieg() {
    if (liczbaPlatkow >= maksymalnaLiczbaPlatkow) {
        return;
    }

    let snieg = document.createElement("div");

    snieg.className = "snieg";
    snieg.textContent = "❄";

    snieg.style.left = Math.random() * 100 + "vw";
    snieg.style.fontSize = (10 + Math.random() * 16) + "px";

    let czas = 9 + Math.random() * 8;

    snieg.style.animationDuration = czas + "s";
    snieg.style.opacity = 0.4 + Math.random() * 0.5;

    document.body.appendChild(snieg);
    liczbaPlatkow++;

    setTimeout(function() {
        snieg.remove();
        liczbaPlatkow--;
    }, czas * 1000);
}

setInterval(stworzSnieg, 450);

/* SWIATECZNE ZYCZENIA W 20 JEZYKACH */

let jezyki = [
    {
        flaga: "🇵🇱",
        nazwa: "Polski",
        tekst: "Wesołych Świąt i szczęśliwego Nowego Roku! Niech ten wyjątkowy czas przyniesie Ci dużo radości, spokoju i miłości."
    },
    {
        flaga: "🇬🇧",
        nazwa: "Angielski",
        tekst: "Merry Christmas and a Happy New Year! May this special time bring you joy, peace and love."
    },
    {
        flaga: "🇩🇪",
        nazwa: "Niemiecki",
        tekst: "Frohe Weihnachten und ein glückliches neues Jahr! Ich wünsche dir Freude, Frieden und Liebe."
    },
    {
        flaga: "🇫🇷",
        nazwa: "Francuski",
        tekst: "Joyeux Noël et bonne année ! Que cette période magique soit remplie de joie, de paix et d'amour."
    },
    {
        flaga: "🇪🇸",
        nazwa: "Hiszpański",
        tekst: "¡Feliz Navidad y próspero Año Nuevo! Que estas fiestas estén llenas de alegría, paz y amor."
    },
    {
        flaga: "🇮🇹",
        nazwa: "Włoski",
        tekst: "Buon Natale e felice anno nuovo! Ti auguro tanta gioia, serenità e amore."
    },
    {
        flaga: "🇷🇺",
        nazwa: "Rosyjski",
        tekst: "С Рождеством и Новым годом! Пусть эти праздники принесут радость, мир и любовь."
    },
    {
        flaga: "🇺🇦",
        nazwa: "Ukraiński",
        tekst: "Веселого Різдва та щасливого Нового року! Нехай ці свята принесуть радість, мир і любов."
    },
    {
        flaga: "🇨🇿",
        nazwa: "Czeski",
        tekst: "Veselé Vánoce a šťastný nový rok! Přeji ti hodně radosti, klidu a lásky."
    },
    {
        flaga: "🇸🇰",
        nazwa: "Słowacki",
        tekst: "Veselé Vianoce a šťastný nový rok! Prajem ti veľa radosti, pokoja a lásky."
    },
    {
        flaga: "🇳🇱",
        nazwa: "Niderlandzki",
        tekst: "Vrolijk kerstfeest en een gelukkig nieuwjaar! Ik wens je veel vreugde, vrede en liefde."
    },
    {
        flaga: "🇵🇹",
        nazwa: "Portugalski",
        tekst: "Feliz Natal e um próspero Ano Novo! Que esta época traga alegria, paz e amor."
    },
    {
        flaga: "🇸🇪",
        nazwa: "Szwedzki",
        tekst: "God jul och gott nytt år! Jag önskar dig glädje, frid och kärlek."
    },
    {
        flaga: "🇳🇴",
        nazwa: "Norweski",
        tekst: "God jul og godt nytt år! Jeg ønsker deg glede, fred og kjærlighet."
    },
    {
        flaga: "🇩🇰",
        nazwa: "Duński",
        tekst: "Glædelig jul og godt nytår! Jeg ønsker dig glæde, fred og kærlighed."
    },
    {
        flaga: "🇫🇮",
        nazwa: "Fiński",
        tekst: "Hyvää joulua ja onnellista uutta vuotta! Toivon sinulle iloa, rauhaa ja rakkautta."
    },
    {
        flaga: "🇬🇷",
        nazwa: "Grecki",
        tekst: "Καλά Χριστούγεννα και ευτυχισμένο το νέο έτος! Σου εύχομαι χαρά, ειρήνη και αγάπη."
    },
    {
        flaga: "🇯🇵",
        nazwa: "Japoński",
        tekst: "メリークリスマス、そして良いお年を！喜びと平和と愛に満ちた休日になりますように。"
    },
    {
        flaga: "🇨🇳",
        nazwa: "Chiński",
        tekst: "圣诞快乐，新年快乐！愿这个特别的节日充满欢乐、平安与爱。"
    },
    {
        flaga: "🇹🇷",
        nazwa: "Turecki",
        tekst: "Mutlu Noeller ve mutlu yıllar! Bu özel günlerin sana neşe, huzur ve sevgi getirmesini dilerim."
    }
];


/* TWORZENIE KART */

let miejsceNaKarty = document.getElementById("kartyZyczen");

if (miejsceNaKarty) {

    jezyki.forEach(function(jezyk, index) {

        let karta = document.createElement("div");

        karta.className = "karta-zyczen";

        karta.style.animationDelay = (index * 0.08) + "s";

        karta.innerHTML = `
            <div>
                <div class="flaga">${jezyk.flaga}</div>

                <h3>${jezyk.nazwa}</h3>

                <p class="tekst-zyczen">${jezyk.tekst}</p>
            </div>

            <button type="button" class="kopiuj">
                Kopiuj życzenia
            </button>
        `;

        let przycisk = karta.querySelector(".kopiuj");

        przycisk.addEventListener("click", function() {
            kopiujZyczenia(jezyk.tekst, przycisk);
        });

        miejsceNaKarty.appendChild(karta);
    });
}


/* KOPIOWANIE ZYCZEN */

function kopiujZyczenia(tekst, przycisk) {

    navigator.clipboard.writeText(tekst).then(function() {

        przycisk.textContent = "✓ Skopiowano!";

        setTimeout(function() {
            przycisk.textContent = "Kopiuj życzenia";
        }, 2000);

    }).catch(function() {

        przycisk.textContent = "Nie udało się skopiować";

        setTimeout(function() {
            przycisk.textContent = "Kopiuj życzenia";
        }, 2000);

    });
}


/* LOSOWANIE ZYCZEN */

function losujZyczenia() {

    let losowyIndex = Math.floor(Math.random() * jezyki.length);

    let jezyk = jezyki[losowyIndex];

    let miejsce = document.getElementById("losoweZyczenia");

    if (miejsce) {

        miejsce.style.opacity = "0";

        setTimeout(function() {

            miejsce.innerHTML =
                jezyk.flaga + " " + jezyk.nazwa +
                "<br><br>" + jezyk.tekst;

            miejsce.style.opacity = "1";

        }, 400);
    }
}
