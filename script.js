
const plyty = document.getElementById("plyty");
const drzwi = document.getElementById("drzwi");
const blaty = document.getElementById("blaty");

const waga = document.getElementById("waga");
const pietro = document.getElementById("pietro");
const winda = document.getElementById("winda");
const piec = document.getElementById("piec");

const wynikWaga = document.getElementById("wynikWaga");
const wynikKondygnacje = document.getElementById("wynikKondygnacje");
const wynikElementy = document.getElementById("wynikElementy");
const wynikPiec = document.getElementById("wynikPiec");
const wynikRazem = document.getElementById("wynikRazem");

const log = document.getElementById("log");
const reset = document.getElementById("reset");
const floorInfo = document.getElementById("floorInfo");

// ZAPAMIĘTANIE WYBRANEGO PIĘTRA
let poprzedniePietro = pietro.value;

// FORMATOWANIE KWOT
function formatPLN(kwota) {
    return kwota.toLocaleString("pl-PL", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " zł";
}

// AKTUALIZACJA USTAWIEŃ WINDY
function ustawWinde() {

    if (winda.checked) {
        // Zapamiętaj piętro wybrane przed włączeniem windy
        poprzedniePietro = pietro.value;

        // Winda zawsze oznacza parter + pierwsze piętro
        pietro.value = "2";
        pietro.disabled = true;

        floorInfo.textContent =
            "Winda aktywna – automatycznie liczone są 2 kondygnacje.";
    } else {
        // Odblokuj wybór piętra
        pietro.disabled = false;

        // Przywróć wcześniej wybrane piętro
        pietro.value = poprzedniePietro;

        floorInfo.textContent =
            "Parter liczony jest jako 1 kondygnacja.";
    }

    oblicz();
}

// GŁÓWNE OBLICZANIE
function oblicz() {

    const liczbaPlyt = Math.max(0, parseInt(plyty.value, 10) || 0);
    const liczbaDrzwi = Math.max(0, parseInt(drzwi.value, 10) || 0);
    const liczbaBlatow = Math.max(0, parseInt(blaty.value, 10) || 0);

    const stawkaWagowa = Number(waga.value);

    // WINDĘ traktujemy jako 2 kondygnacje
    const kondygnacje = winda.checked
        ? 2
        : Number(pietro.value);

    // ŁĄCZNA LICZBA ELEMENTÓW
    const liczbaElementow =
        liczbaPlyt + liczbaDrzwi + liczbaBlatow;

    // OPŁATA WAGOWA
    const oplataWaga = stawkaWagowa * kondygnacje;

    // OPŁATA ZA KONDYGNACJE – RAZ ZA CAŁE ZLECENIE
    const oplataKondygnacje = liczbaElementow > 0
        ? 20 * kondygnacje
        : 0;

    // OPŁATA ZA SZTUKI
    const oplataSztuki = liczbaElementow * 5;

    // ŁĄCZNA OPŁATA ZA ELEMENTY
    const lacznaOplataElementy =
        oplataKondygnacje + oplataSztuki;

    // PIEC / WKŁAD KOMINKOWY
    const oplataZaPiec = piec.checked
        ? 160 * kondygnacje
        : 0;

    // CAŁKOWITA KWOTA
    const suma =
        oplataWaga +
        lacznaOplataElementy +
        oplataZaPiec;

    // AKTUALIZACJA WYNIKÓW
    wynikWaga.textContent = formatPLN(oplataWaga);

    wynikKondygnacje.textContent = winda.checked
        ? "2 (winda)"
        : String(kondygnacje);

    wynikElementy.textContent =
        formatPLN(lacznaOplataElementy);

    wynikPiec.textContent = formatPLN(oplataZaPiec);

    wynikRazem.textContent = formatPLN(suma);

    // LOG OBLICZEŃ
    let trescLog = "";

    trescLog += `
        <div class="log-section">
            <strong>1. Parametry wniesienia</strong>
            Liczba kondygnacji: ${kondygnacje}<br>
            ${winda.checked
                ? "Winda: włączona (parter + 1. piętro)"
                : "Winda: wyłączona"}
        </div>
    `;

    trescLog += `
        <div class="log-section">
            <strong>2. Opłata wagowa</strong>
            ${formatPLN(stawkaWagowa)} × ${kondygnacje}
            = ${formatPLN(oplataWaga)}
        </div>
    `;

    trescLog += `
        <div class="log-section">
            <strong>3. Opłata za elementy</strong>
            Płyty GK / OSB: ${liczbaPlyt} szt.<br>
            Drzwi: ${liczbaDrzwi} szt.<br>
            Blaty / elementy powyżej 2 m: ${liczbaBlatow} szt.<br>
            Łącznie: ${liczbaElementow} szt.<br><br>
            Opłata kondygnacyjna:
            ${liczbaElementow > 0
                ? `20 zł × ${kondygnacje} = ${formatPLN(oplataKondygnacje)}`
                : "0,00 zł – brak elementów"}<br>
            Opłata za sztuki:
            ${liczbaElementow} × 5 zł = ${formatPLN(oplataSztuki)}<br>
            Razem: ${formatPLN(lacznaOplataElementy)}
        </div>
    `;

    trescLog += `
        <div class="log-section">
            <strong>4. Piec / wkład kominkowy</strong>
            ${piec.checked
                ? `160 zł × ${kondygnacje} = ${formatPLN(oplataZaPiec)}`
                : "Nie wybrano – 0,00 zł"}
        </div>
    `;

    trescLog += `
        <div class="log-total">
            ŁĄCZNA KWOTA: ${formatPLN(suma)}
        </div>
    `;

    log.innerHTML = trescLog;
}

// AUTOMATYCZNE PRZELICZANIE
plyty.addEventListener("input", oblicz);
drzwi.addEventListener("input", oblicz);
blaty.addEventListener("input", oblicz);

waga.addEventListener("change", oblicz);
pietro.addEventListener("change", () => {
    poprzedniePietro = pietro.value;
    oblicz();
});

piec.addEventListener("change", oblicz);
winda.addEventListener("change", ustawWinde);

// CZYSZCZENIE KALKULATORA
reset.addEventListener("click", () => {

    plyty.value = 0;
    drzwi.value = 0;
    blaty.value = 0;

    waga.value = "20";
    pietro.value = "1";
    poprzedniePietro = "1";

    winda.checked = false;
    piec.checked = false;

    pietro.disabled = false;

    floorInfo.textContent =
        "Parter liczony jest jako 1 kondygnacja.";

    oblicz();
});

// PIERWSZE OBLICZENIE
oblicz();
