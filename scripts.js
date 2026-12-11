const cards = document.querySelectorAll(".pcard, .lcard");
document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    const f = button.dataset.filter;
    cards.forEach(card => {
      // TODO: replace ‘false’ below with a check of this card's data-favorite value.
      const match = f === "all"
        || (f === "favorites" && card.dataset.favorite === "true")
        || card.dataset.type === f;
      card.hidden = !match;
    });
  });
});
