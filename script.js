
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

const logObliczen = document.getElementById("logObliczen");

// Formatowanie kwot
function formatPLN(kwota) {
    return kwota.toLocaleString("pl-PL", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " zł";
}

// Dodawanie wpisu do LOG-u
function dodajLog(tytul, opis, dzialanie, kwota) {
    const klasa = kwota === 0 ? "log-item zero" : "log-item";

    logObliczen.innerHTML += `
        <div class="${klasa}">
            <h3>${tytul}</h3>
            <p class="log-description">${opis}</p>
            <div class="log-math">${dzialanie}</div>
            <div class="log-amount">
                <span>Naliczona opłata:</span>
                <strong>${formatPLN(kwota)}</strong>
            </div>
        </div>
    `;
}

// Główne obliczenia
function oblicz() {

    const plyty = Math.max(0, Math.floor(Number(pola.plyty.value) || 0));
    const drzwi = Math.max(0, Math.floor(Number(pola.drzwi.value) || 0));
    const blaty = Math.max(0, Math.floor(Number(pola.blaty.value) || 0));

    const stawkaWagowa = Number(pola.waga.value) || 0;
    const kondygnacje = Number(pola.pietro.value);

    const nazwaWagi = pola.waga.options[pola.waga.selectedIndex].text;
    const nazwaPietra = pola.pietro.options[pola.pietro.selectedIndex].text;

    const liczbaElementow = plyty + drzwi + blaty;

    // Opłata wagowa
    const oplataWagowa = stawkaWagowa * kondygnacje;

    // Opłata za kondygnacje elementów
    const oplataKondygnacje = liczbaElementow > 0
        ? 20 * kondygnacje
        : 0;

    // Opłata za sztuki
    const oplataElementy = liczbaElementow * 5;

    // Piec / wkład kominkowy
    const oplataPiec = pola.piec.checked ? 160 : 0;

    // Suma
    const razem =
        oplataWagowa +
        oplataKondygnacje +
        oplataElementy +
        oplataPiec;

    // Wyświetlanie podsumowania
    wyniki.waga.textContent = formatPLN(oplataWagowa);
    wyniki.kondygnacje.textContent = formatPLN(oplataKondygnacje);
    wyniki.elementy.textContent = formatPLN(oplataElementy);
    wyniki.piec.textContent = formatPLN(oplataPiec);
    wyniki.razem.textContent = formatPLN(razem);

    // Czyszczenie poprzedniego LOG-u
    logObliczen.innerHTML = "";

    // 1. Opłata wagowa
    let opisWagi;
    let dzialanieWagi;

    if (stawkaWagowa > 0) {
        opisWagi = `
            Wybrany przedział wagowy to ${nazwaWagi}.
            Stawka wynosi ${formatPLN(stawkaWagowa)} za każdą kondygnację.
            Docelowe miejsce wniesienia: ${nazwaPietra}.
            Do obliczenia przyjmujemy ${kondygnacje} kondygnacje,
            licząc parter jako pierwszą.
        `;

        dzialanieWagi =
            `${formatPLN(stawkaWagowa)} × ${kondygnacje} = ${formatPLN(oplataWagowa)}`;
    } else {
        opisWagi = `
            Nie wybrano przedziału wagowego.
            Stawka wagowa nie została naliczona.
        `;

        dzialanieWagi = `0 zł × ${kondygnacje} = 0,00 zł`;
    }

    dodajLog(
        "1. Opłata wagowa",
        opisWagi,
        dzialanieWagi,
        oplataWagowa
    );

    // 2. Opłata za kondygnacje elementów
    let opisKondygnacji;
    let dzialanieKondygnacji;

    if (liczbaElementow > 0) {
        opisKondygnacji = `
            W zleceniu znajdują się elementy do wniesienia.
            Naliczamy 20 zł za każdą kondygnację.
            Opłata jest liczona tylko raz za całe zlecenie,
            a nie osobno za każdą sztukę.
            Wybrana kondygnacja: ${nazwaPietra}.
        `;

        dzialanieKondygnacji =
            `20,00 zł × ${kondygnacje} = ${formatPLN(oplataKondygnacje)}`;
    } else {
        opisKondygnacji = `
            Nie wprowadzono żadnych płyt, drzwi ani blatów.
            Dlatego dodatkowa opłata 20 zł za kondygnację
            nie jest naliczana.
        `;

        dzialanieKondygnacji = `Brak elementów = 0,00 zł`;
    }

    dodajLog(
        "2. Opłata za kondygnacje elementów",
        opisKondygnacji,
        dzialanieKondygnacji,
        oplataKondygnacje
    );

    // 3. Opłata za elementy
    const opisElementow = `
        Opłata wynosi 5 zł za każdą sztukę.
        Płyty GK / OSB: ${plyty} szt.
        Drzwi: ${drzwi} szt.
        Blaty / elementy powyżej 2 m: ${blaty} szt.
        Łącznie: ${liczbaElementow} szt.
    `;

    const dzialanieElementow =
        `${liczbaElementow} × 5,00 zł = ${formatPLN(oplataElementy)}`;

    dodajLog(
        "3. Opłata za elementy",
        opisElementow,
        dzialanieElementow,
        oplataElementy
    );

    // 4. Piec / wkład kominkowy
    let opisPieca;
    let dzialaniePieca;

    if (pola.piec.checked) {
        opisPieca = `
            Zaznaczono piec lub wkład kominkowy.
            Za tę usługę doliczana jest jednorazowa opłata 160 zł.
        `;

        dzialaniePieca = `1 × 160,00 zł = 160,00 zł`;
    } else {
        opisPieca = `
            Nie zaznaczono pieca ani wkładu kominkowego.
            Dodatkowa opłata nie jest naliczana.
        `;

        dzialaniePieca = `Nie wybrano = 0,00 zł`;
    }

    dodajLog(
        "4. Piec / wkład kominkowy",
        opisPieca,
        dzialaniePieca,
        oplataPiec
    );

    // 5. Końcowe podsumowanie
    logObliczen.innerHTML += `
        <div class="log-final">
            <p>5. KOŃCOWE PODSUMOWANIE</p>

            <div class="log-math">
                ${formatPLN(oplataWagowa)}
                + ${formatPLN(oplataKondygnacje)}
                + ${formatPLN(oplataElementy)}
                + ${formatPLN(oplataPiec)}
                = ${formatPLN(razem)}
            </div>

            <strong>${formatPLN(razem)}</strong>
        </div>
    `;
}

// Automatyczne przeliczanie
Object.values(pola).forEach(pole => {
    pole.addEventListener("input", oblicz);
    pole.addEventListener("change", oblicz);
});

// Reset kalkulatora
document.getElementById("reset").addEventListener("click", function() {

    pola.plyty.value = 0;
    pola.drzwi.value = 0;
    pola.blaty.value = 0;
    pola.waga.value = 0;
    pola.pietro.value = 1;
    pola.piec.checked = false;

    oblicz();
});

// Pierwsze obliczenie
oblicz();
