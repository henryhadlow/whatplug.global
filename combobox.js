// A text field that suggests countries as you type

const simplify = (text) => text.normalize("NFD").replace(/\p{Mn}/gu, "").toLowerCase().trim();

const namesOf = (country) => [country.name, ...(country.aliases || [])].map(simplify);

export function search(countries, text) {
  const query = simplify(text);
  if (!query) return [];
  const score = (country) => {
    const names = [...namesOf(country), country.code.toLowerCase()];
    if (names.includes(query)) return 100;
    const boost = country.boost || 1;
    if (names.some((name) => name.startsWith(query))) return 10 * boost;
    if (names.some((name) => name.split(/[\s-]+/).some((word) => word.startsWith(query)))) return boost;
    return 0;
  };
  return countries
    .map((country) => ({ country, points: score(country) }))
    .filter(({ points }) => points > 0)
    .sort((a, b) => b.points - a.points)
    .map(({ country }) => country);
}

export function combobox(id, countries) {
  const example = countries[Math.floor(Math.random() * countries.length)];
  const element = document.createElement("div");
  element.className = "combobox";
  element.innerHTML = `
    <input id="${id}" type="text" role="combobox" autocomplete="off" autocorrect="off" spellcheck="false"
      aria-expanded="false" aria-autocomplete="list" aria-controls="${id}-list">
    <ul id="${id}-list" role="listbox" hidden></ul>`;
  const input = element.querySelector("input");
  const list = element.querySelector("ul");
  input.placeholder = `eg ${example.name}`;

  let matches = [];
  let active = -1;

  function highlight(index) {
    active = index;
    [...list.children].forEach((item, i) => item.setAttribute("aria-selected", i === index));
    if (index >= 0) {
      input.setAttribute("aria-activedescendant", list.children[index].id);
      list.children[index].scrollIntoView({ block: "nearest" });
    } else {
      input.removeAttribute("aria-activedescendant");
    }
  }

  function show(results) {
    matches = results;
    list.replaceChildren(...results.map((country, i) => {
      const item = document.createElement("li");
      item.id = `${id}-option-${i}`;
      item.setAttribute("role", "option");
      item.textContent = country.name;
      // mousedown fires before the field loses focus, so the list is still there
      item.addEventListener("mousedown", (event) => {
        event.preventDefault();
        choose(country);
      });
      return item;
    }));
    list.hidden = results.length === 0;
    input.setAttribute("aria-expanded", results.length > 0);
    highlight(results.length > 0 ? 0 : -1);
  }

  function choose(country) {
    input.value = country.name;
    show([]);
  }

  input.addEventListener("input", () => show(search(countries, input.value).slice(0, 10)));
  input.addEventListener("blur", () => {
    if (!list.hidden && matches[active]) choose(matches[active]);
  });
  input.addEventListener("keydown", (event) => {
    if (list.hidden) return;
    if (event.key === "ArrowDown") highlight((active + 1) % matches.length);
    else if (event.key === "ArrowUp") highlight((active - 1 + matches.length) % matches.length);
    else if (event.key === "Enter") choose(matches[active]);
    else if (event.key === "Escape") show([]);
    else return;
    event.preventDefault();
  });

  return {
    element,
    isBlank: () => input.value.trim() === "",
    country: () => countries.find((country) => namesOf(country).includes(simplify(input.value))),
  };
}
