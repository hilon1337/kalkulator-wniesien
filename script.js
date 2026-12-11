
const pola = {
  waga: document.getElementById("waga"),
  pietro: document.getElementById("pietro"),
  winda: document.getElementById("winda"),
  plyty: document.getElementById("plyty"),
  drzwi: document.getElementById("drzwi"),
  blaty: document.getElementById("blaty"),
  piec: document.getElementById("piec")
};

const formatuj = (kwota) =>
  kwota.toLocaleString("pl-PL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + " zł";

function pobierzIlosc(pole) {
  return Math.max(0, Math.floor(Number(pole.value) || 0));
}

function dodajLinie(opis, kwota) {
  const linia = document.createElement("div");
  linia.className = "log-line";

  const opisElement = document.createElement("span");
  opisElement.className = "log-description";
  opisElement.textContent = opis;

  const kwotaElement = document.createElement("strong");
  kwotaElement.textContent = formatuj(kwota);

  linia.append(opisElement, kwotaElement);
  document.getElementById("log").appendChild(linia);
}

function ustawWinde() {
  pola.pietro.disabled = pola.winda.checked;
  oblicz();
}

function oblicz() {
  const stawkaWagowa = Number(pola.waga.value);

  const kondygnacje = pola.winda.checked
    ? 2
    : Number(pola.pietro.value) + 1;

  const liczbaPlyt = pobierzIlosc(pola.plyty);
  const liczbaDrzwi = pobierzIlosc(pola.drzwi);
  const liczbaBlatow = pobierzIlosc(pola.blaty);

  const liczbaElementow =
    liczbaPlyt + liczbaDrzwi + liczbaBlatow;

  const oplataWaga = stawkaWagowa * kondygnacje;

  const oplataKondygnacje = liczbaElementow > 0
    ? 20 * kondygnacje
    : 0;

  const oplataElementy = liczbaElementow * 5;

  const oplataPiec = pola.piec.checked
    ? 160 * kondygnacje
    : 0;

  const suma =
    oplataWaga +
    oplataKondygnacje +
    oplataElementy +
    oplataPiec;

  // PODSUMOWANIE

  document.getElementById("wynikWaga").textContent =
    formatuj(oplataWaga);

  document.getElementById("wynikKondygnacje").textContent =
    formatuj(oplataKondygnacje);

  document.getElementById("wynikElementy").textContent =
    formatuj(oplataElementy);

  document.getElementById("wynikPiec").textContent =
    formatuj(oplataPiec);

  document.getElementById("wynikRazem").textContent =
    formatuj(suma);

  // PODZIAŁ KWOTY

  const kwotaNetto = suma / 1.23;

  // Kierowca: BRUTTO / 1,23 × 35%.
  const kwotaKierowcy = kwotaNetto * 0.35;

  // Jarek: BRUTTO / 1,23 minus kwota kierowcy.
  const kwotaJarka = kwotaNetto - kwotaKierowcy;

  document.getElementById("wynikKierowca").textContent =
    formatuj(kwotaKierowcy);

  document.getElementById("wynikJarek").textContent =
    formatuj(kwotaJarka);

  // LOG – SZCZEGÓŁOWE WYLICZENIE

  const log = document.getElementById("log");
  log.innerHTML = "";

  dodajLinie(
    `Stawka wagowa: ${stawkaWagowa} zł × ${kondygnacje} kondygnacje`,
    oplataWaga
  );

  const opisPietra = pola.winda.checked
    ? "Winda włączona – automatycznie parter + 1 piętro"
    : `Wybrane piętro: ${pola.pietro.value} – razem ${kondygnacje} kondygnacje`;

  const informacja = document.createElement("div");
  informacja.className = "log-note";
  informacja.textContent = opisPietra;
  log.appendChild(informacja);

  if (liczbaElementow > 0) {
    dodajLinie(
      `Opłata za kondygnacje: 20 zł × ${kondygnacje}`,
      oplataKondygnacje
    );
  } else {
    dodajLinie(
      "Opłata kondygnacyjna za elementy – brak elementów",
      0
    );
  }

  if (liczbaPlyt > 0) {
    dodajLinie(
      `${liczbaPlyt} × płyty GK / OSB po 5 zł`,
      liczbaPlyt * 5
    );
  }

  if (liczbaDrzwi > 0) {
    dodajLinie(
      `${liczbaDrzwi} × drzwi po 5 zł`,
      liczbaDrzwi * 5
    );
  }

  if (liczbaBlatow > 0) {
    dodajLinie(
      `${liczbaBlatow} × blaty / elementy powyżej 2 m po 5 zł`,
      liczbaBlatow * 5
    );
  }

  dodajLinie(
    `Łączna liczba elementów: ${liczbaElementow} × 5 zł`,
    oplataElementy
  );

  if (pola.piec.checked) {
    dodajLinie(
      `Piec kominkowy: 160 zł × ${kondygnacje} kondygnacje`,
      oplataPiec
    );
  } else {
    dodajLinie("Piec kominkowy – wyłączony", 0);
  }

  const logTotal = document.createElement("div");
  logTotal.className = "log-total";

  const logTotalOpis = document.createElement("span");
  logTotalOpis.textContent = "RAZEM BRUTTO";

  const logTotalKwota = document.createElement("strong");
  logTotalKwota.textContent = formatuj(suma);

  logTotal.append(logTotalOpis, logTotalKwota);
  log.appendChild(logTotal);
}

// AUTOMATYCZNE PRZELICZANIE

Object.values(pola).forEach((pole) => {
  pole.addEventListener("input", oblicz);
  pole.addEventListener("change", oblicz);
});

// OBSŁUGA WINDY

pola.winda.addEventListener("change", ustawWinde);

// RESET KALKULATORA

document.getElementById("reset").addEventListener("click", () => {
  pola.waga.value = "20";
  pola.pietro.value = "0";
  pola.winda.checked = false;
  pola.plyty.value = "0";
  pola.drzwi.value = "0";
  pola.blaty.value = "0";
  pola.piec.checked = false;

  ustawWinde();
});

// START

ustawWinde();
