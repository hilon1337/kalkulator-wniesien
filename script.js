
const pola = {
    plyty: document.getElementById("plyty"),
    drzwi: document.getElementById("drzwi"),
    blaty: document.getElementById("blaty"),
    waga: document.getElementById("waga"),
    pietro: document.getElementById("pietro"),
    piec: document.getElementById("piec")
};

const wyniki = {
    waga: document.getElementById("wynikWaga"),
    kondygnacje: document.getElementById("wynikKondygnacje"),
    elementy: document.getElementById("wynikElementy"),
    piec: document.getElementById("wynikPiec"),
    razem: document.getElementById("wynikRazem")
};

const log = document.getElementById("log");
const resetButton = document.getElementById("reset");

function formatPLN(kwota) {
    return kwota.toLocaleString("pl-PL", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " zł";
}

function pobierzLiczbe(pole) {
    return Math.max(0, parseInt(pole.value, 10) || 0);
}

function dodajLog(nazwa, opis) {
    return `
        <div class="log-section">
            <strong>${nazwa}</strong>
            <div>${opis}</div>
        </div>
    `;
}

function oblicz() {
    const plyty = pobierzLiczbe(pola.plyty);
    const drzwi = pobierzLiczbe(pola.drzwi);
    const blaty = pobierzLiczbe(pola.blaty);

    const liczbaElementow = plyty + drzwi + blaty;

    const stawkaWagowa = Number(pola.waga.value);
    const kondygnacje = Number(pola.pietro.value);

    // OPŁATA WAGOWA
    const oplataWagowa = stawkaWagowa * kondygnacje;

    // OPŁATA ZA KONDYGNACJE ELEMENTÓW
    const oplataKondygnacje = liczbaElementow > 0
        ? 20 * kondygnacje
        : 0;

    // OPŁATA ZA ELEMENTY
    const oplataElementy = liczbaElementow * 5;

    // PIEC / WKŁAD KOMINKOWY
    // 160 ZŁ ZA KAŻDĄ KONDYGNACJĘ
    const oplataPiec = pola.piec.checked
        ? 160 * kondygnacje
        : 0;

    // SUMA KOŃCOWA
    const suma =
        oplataWagowa +
        oplataKondygnacje +
        oplataElementy +
        oplataPiec;

    // AKTUALIZACJA WYNIKÓW
    wyniki.waga.textContent = formatPLN(oplataWagowa);
    wyniki.kondygnacje.textContent = formatPLN(oplataKondygnacje);
    wyniki.elementy.textContent = formatPLN(oplataElementy);
    wyniki.piec.textContent = formatPLN(oplataPiec);
    wyniki.razem.textContent = formatPLN(suma);

    // LOG OBLICZEŃ
    let trescLog = "";

    trescLog += dodajLog(
        "1. Opłata wagowa",
        `${formatPLN(stawkaWagowa)} × ${kondygnacje} kondygnacji = <b>${formatPLN(oplataWagowa)}</b>`
    );

    trescLog += dodajLog(
        "2. Opłata za kondygnacje elementów",
        liczbaElementow > 0
            ? `20,00 zł × ${kondygnacje} kondygnacji = <b>${formatPLN(oplataKondygnacje)}</b>`
            : `Brak elementów do wniesienia = <b>0,00 zł</b>`
    );

    trescLog += dodajLog(
        "3. Opłata za elementy",
        `${liczbaElementow} szt. × 5,00 zł = <b>${formatPLN(oplataElementy)}</b>`
    );

    trescLog += dodajLog(
        "4. Piec / wkład kominkowy",
        pola.piec.checked
            ? `160,00 zł × ${kondygnacje} kondygnacji = <b>${formatPLN(oplataPiec)}</b>`
            : `Nie wybrano pieca / wkładu kominkowego = <b>0,00 zł</b>`
    );

    trescLog += `
        <div class="log-total">
            5. ŁĄCZNA KWOTA: ${formatPLN(suma)}
        </div>
    `;

    log.innerHTML = trescLog;
}

// AUTOMATYCZNE PRZELICZANIE
Object.values(pola).forEach(pole => {
    pole.addEventListener("input", oblicz);
    pole.addEventListener("change", oblicz);
});

// RESET KALKULATORA
resetButton.addEventListener("click", () => {
    pola.plyty.value = 0;
    pola.drzwi.value = 0;
    pola.blaty.value = 0;
    pola.waga.value = 20;
    pola.pietro.value = 1;
    pola.piec.checked = false;

    oblicz();
});

// PIERWSZE OBLICZENIE PO URUCHOMIENIU
oblicz();
