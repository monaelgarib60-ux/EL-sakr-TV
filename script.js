
// EL_sakr TV - Main JavaScript

document.addEventListener("DOMContentLoaded", () => {

  // Search
  const searchBox = document.getElementById("searchBox");
  const searchInput = document.getElementById("searchInput");

  window.toggleSearch = function () {
    searchBox.classList.toggle("active");

    if (searchBox.classList.contains("active")) {
      searchInput.focus();
    } else {
      searchInput.value = "";
      filterCards("");
    }
  };

  function filterCards(query) {
    const cards = document.querySelectorAll(".media-card");

    cards.forEach(card => {
      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(query.toLowerCase())
        ? ""
        : "none";
    });
  }

  searchInput.addEventListener("input", event => {
    filterCards(event.target.value.trim());
  });

  // Smooth navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Welcome message
  console.log("EL_sakr TV is ready!");

});
