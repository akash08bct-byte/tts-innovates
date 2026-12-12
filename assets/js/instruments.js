const directory = document.querySelector("#instruments");
const search = directory.querySelector("input");
const categories = directory.querySelectorAll("article");

function filterInstruments() {
  const query = search.value.trim().toLowerCase();
  for (const category of categories) {
    const heading = category.querySelector("h3").textContent;
    for (const link of category.querySelectorAll("a")) {
      const text = heading + " " + link.textContent;
      link.hidden = !text.toLowerCase().includes(query);
    }
    category.hidden = !category.querySelector("a:not([hidden])");
  }
  directory.querySelector("[role=status]").hidden =
    !!directory.querySelector("article:not([hidden])");
}

search.hidden = false;
search.addEventListener("input", filterInstruments);
filterInstruments();
