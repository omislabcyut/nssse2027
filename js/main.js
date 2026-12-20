(function () {
  var mainNav = document.getElementById("mainNav");
  var scrim = document.getElementById("scrim");
  var menuToggle = document.getElementById("menuToggle");

  function closeAllDropdowns(except) {
    document.querySelectorAll(".navbtn[data-dropdown]").forEach(function (btn) {
      if (btn === except) return;
      btn.setAttribute("aria-expanded", "false");
      var dd = document.getElementById(btn.getAttribute("data-dropdown"));
      if (dd) dd.hidden = true;
    });
  }

  document.querySelectorAll(".navbtn[data-dropdown]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var dd = document.getElementById(btn.getAttribute("data-dropdown"));
      var isOpen = btn.getAttribute("aria-expanded") === "true";
      closeAllDropdowns(isOpen ? null : btn);
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
      if (dd) dd.hidden = isOpen;
    });
  });

  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(".dropdown")) return;
    closeAllDropdowns(null);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllDropdowns(null);
      closeMenu();
    }
  });

  function openMenu() {
    mainNav.classList.add("open");
    scrim.classList.add("open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "關閉選單");
  }

  function closeMenu() {
    if (!mainNav || !scrim || !menuToggle) return;
    mainNav.classList.remove("open");
    scrim.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "開啟選單");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      if (mainNav.classList.contains("open")) closeMenu();
      else openMenu();
    });
  }
  if (scrim) scrim.addEventListener("click", function () {
    closeMenu();
    closeAllDropdowns(null);
  });

  document.querySelectorAll(".day-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var day = tab.getAttribute("data-day");
      document.querySelectorAll(".day-tab").forEach(function (t) {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      document.querySelectorAll(".agenda-day").forEach(function (p) {
        p.hidden = p.getAttribute("data-day") !== day;
      });
    });
  });
})();
