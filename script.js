// 1. Definicja zapytania mediowego
// const wideScreenQuery = "(min-width: 600px)";
const mobileScreenQuery = "(max-width: 767px)";

// 2. Utworzenie obiektu MediaQueryList
// const mql = window.matchMedia(wideScreenQuery);
const mbql = window.matchMedia(mobileScreenQuery);

// 3. Funkcja obsługująca zmianę stanu
/*function handleScreenChange(e) {
    const infoElement = document.getElementById('info');
    if (e.matches) {
        // Zapytanie jest spełnione (ekran ma min. 600px)
        infoElement.innerHTML = 'Duży ekran! (Szerokość ≥ 600px)';
        infoElement.style.backgroundColor = '#d4edda'; // Zielony
        infoElement.style.color = '#155724';
    } else {
        // Zapytanie nie jest spełnione (ekran jest mniejszy niż 600px)
        infoElement.innerHTML = 'Mały ekran! (Szerokość < 600px)';
        infoElement.style.backgroundColor = '#f8d7da'; // Czerwony
        infoElement.style.color = '#721c24';
    }
}
*/
function handleMenuChange(e) {
    const MobilneMenu = document.getElementById("mobilne-menu");
    const KlasyczneMenu = document.getElementById("klasyczne-menu");
    if (e.matches) {
        MobilneMenu.style.display = "inline-block";
        KlasyczneMenu.style.display = "none";
    } else {
        MobilneMenu.style.display = "none";
        KlasyczneMenu.style.display = "block";
    }
}

// 4. Początkowe sprawdzenie stanu
handleMenuChange(mbql);

// 5. Dodanie nasłuchiwacza na przyszłe zmiany
mbql.addEventListener('change', handleMenuChange);

// Wypisanie informacji do konsoli
//console.log("Zapytanie mediowe: " + mql.media);
//console.log("Początkowy stan (matches): " + mql.matches);
