/* ==========================================================
   SCRIPT.JS
   ========================================================== */

/* ----------------------------------------------------------
   1. MOBILMENU
   ---------------------------------------------------------- */
const menuKnap = document.querySelector(".menu-knap");
const hovedmenu = document.querySelector(".hovedmenu");

function lukMenu() {
  hovedmenu.classList.remove("aaben");
  menuKnap.setAttribute("aria-expanded", "false");
  menuKnap.textContent = "Menu";
}

menuKnap.addEventListener("click", function () {
  const erAaben = hovedmenu.classList.toggle("aaben");
  menuKnap.setAttribute("aria-expanded", erAaben);
  menuKnap.textContent = erAaben ? "Luk" : "Menu";
});

const menuLinks = document.querySelectorAll(".menu-link");
menuLinks.forEach(function (link) {
  link.addEventListener("click", lukMenu);
});

/* ----------------------------------------------------------
   2. AKTIVT LAG VED SCROLL (kun på forsiden)
   ---------------------------------------------------------- */
const lag = document.querySelectorAll(".lagbar-lag");
const taeller = document.querySelector(".menu-taeller");

function saetAktivt(nummer) {
  menuLinks.forEach(function (link, i) {
    link.classList.toggle("aktiv", i === nummer);
  });

  lag.forEach(function (streg, i) {
    streg.classList.toggle("aktiv", i <= nummer);
  });

  taeller.textContent = "0" + (nummer + 1) + " AF 04";
}

if (document.body.classList.contains("forside")) {
  const sektioner = document.querySelectorAll("main section[id]");

  const observer = new IntersectionObserver(
    function (poster) {
      poster.forEach(function (post) {
        if (post.isIntersecting) {
          const nummer = Array.from(sektioner).indexOf(post.target);
          saetAktivt(nummer);
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sektioner.forEach(function (sektion) {
    observer.observe(sektion);
  });
}
