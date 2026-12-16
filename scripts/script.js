/* ==========================================================
   SCRIPT.JS
   Ren JavaScript uden biblioteker. Filen gør to ting:
   1. åbner og lukker menuen på mobil
   2. viser hvilket lag (sektion) man er på, når man scroller på forsiden
   ========================================================== */

/* ----------------------------------------------------------
   1. MOBILMENU
   ---------------------------------------------------------- */
// querySelector finder det første element i HTML'en der passer til en CSS selector
const menuKnap = document.querySelector(".menu-knap");
const hovedmenu = document.querySelector(".hovedmenu");

// en funktion er en lille opskrift vi kan bruge igen og igen
function lukMenu() {
  hovedmenu.classList.remove("aaben");
  menuKnap.setAttribute("aria-expanded", "false");
  menuKnap.textContent = "Menu";
}

// addEventListener lytter efter et klik på knappen og kører koden inde i { }
menuKnap.addEventListener("click", function () {
  // toggle tilføjer klassen hvis den mangler og fjerner den hvis den er der.
  // Den giver true tilbage hvis menuen nu er åben
  const erAaben = hovedmenu.classList.toggle("aaben");
  menuKnap.setAttribute("aria-expanded", erAaben);
  // ? : er en kort if/else: hvis menuen er åben står der Luk, ellers Menu
  menuKnap.textContent = erAaben ? "Luk" : "Menu";
});

// når man trykker på et link i menuen, skal menuen lukke igen
const menuLinks = document.querySelectorAll(".menu-link");
menuLinks.forEach(function (link) {
  link.addEventListener("click", lukMenu);
});

/* ----------------------------------------------------------
   2. AKTIVT LAG VED SCROLL (kun på forsiden)
   ---------------------------------------------------------- */
const lag = document.querySelectorAll(".lagbar-lag");
const taeller = document.querySelector(".menu-taeller");

// saetAktivt får et nummer (0, 1, 2 eller 3) og opdaterer menu, lagbar og tæller
function saetAktivt(nummer) {
  // kun det menupunkt der passer til nummeret er aktivt
  menuLinks.forEach(function (link, i) {
    link.classList.toggle("aktiv", i === nummer);
  });

  // lagbaren fyldes op: alle lag til og med det aktive bliver orange
  lag.forEach(function (streg, i) {
    streg.classList.toggle("aktiv", i <= nummer);
  });

  // tælleren på mobil, fx "02 AF 04"
  taeller.textContent = "0" + (nummer + 1) + " AF 04";
}

// contains tjekker om <body> har klassen "forside"
if (document.body.classList.contains("forside")) {
  const sektioner = document.querySelectorAll("main section[id]");

  // IntersectionObserver holder øje med hvornår en sektion kommer ind på skærmen.
  // rootMargin gør "målezonen" til et smalt bånd lige over midten af skærmen,
  // så en sektion først bliver aktiv når den fylder midten
  const observer = new IntersectionObserver(
    function (poster) {
      poster.forEach(function (post) {
        if (post.isIntersecting) {
          // find nummeret på sektionen i listen og gør den aktiv
          const nummer = Array.from(sektioner).indexOf(post.target);
          saetAktivt(nummer);
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  // bed observeren holde øje med hver sektion
  sektioner.forEach(function (sektion) {
    observer.observe(sektion);
  });
}
