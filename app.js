import { countries } from "./countries.js";
import { compare, needsConverter } from "./plugs.js";
import { combobox } from "./combobox.js";

const globes = { "europe-africa": "🌍", "asia-australia": "🌏", americas: "🌎" };
const numbers = ["", "one", "two", "three", "four", "five", "six", "seven"];
const page = document.getElementById("page");

const find = (slug) => countries.find((country) => country.slug === slug);
const named = (country) => (country.the ? `the ${country.name}` : country.name);

// Pages look like ?from=uk, ?to=tuvalu or ?from=uk&to=tuvalu
const address = (from, to) =>
  "?" + new URLSearchParams({ ...(from && { from: from.slug }), ...(to && { to: to.slug }) });

const header = (country) => `
  <header class="wrapper">
    <a href="./" title="Go to the whatplug.global homepage">
      <span class="emojis">⚡${globes[country.globe]}</span> <span class="site-name">whatplug.global</span>
    </a>
  </header>`;

const headline = (text) => `<section class="headline wrapper"><h1>${text}</h1></section>`;

function pictures(country, kind, heading) {
  const [one, width] = kind === "plugs" ? ["plug", 100] : ["socket", 150];
  const volts = country.voltages.map((v) => `<span class="voltage">${v}V</span>`).join(" ");
  const title = kind === "plugs" ? "Plugs" : "Sockets";
  return `
    <div class="${kind} ${numbers[country.plugs.length]}">
      ${heading ? `<h2>${title} in ${named(country)} ${volts}</h2>` : ""}
      <ul>
        ${country.plugs.map((type) => `
          <li class="${one}">
            <p class="type">Type ${type}</p>
            <img src="img/${kind}/${type.toLowerCase()}.svg" alt="Type ${type} ${one}" width="${width}" height="200">
          </li>`).join("")}
      </ul>
    </div>`;
}

const electricals = (inner) =>
  `<section class="electricals" tabindex="0" aria-label="Plugs and sockets"><div class="electricals-inner wrapper">${inner}</div></section>`;

const converterAdvice = `
  <p>You don’t need a voltage converter if everything you plan to take is marked ‘Input: 100&ndash;240V’.</p>
  <p>Laptop and phone chargers are usually OK. Hairdryers are often voltage-specific.</p>`;

function adapterList(adapters) {
  if (adapters.length === 0) return "";
  const buttons = adapters.map(({ from, to }) => {
    const name = `${from.join(", ")} to ${to.join(", ")} adapter`;
    const query = `travel adapter type ${from.join(" ")} plug to type ${to.join(" ")} socket`;
    return `<li class="adapter"><a class="button" href="https://www.google.com/search?${new URLSearchParams({ q: query })}">${name}</a></li>`;
  });
  return `
    <section class="adapters wrapper">
      <h2>${adapters.length === 1 ? "Here’s the adapter you need" : "Here are the adapters you need"}</h2>
      <p>Search for ${adapters.length === 1 ? "it" : "them"} online</p>
      <ul>${buttons.join("")}</ul>
    </section>`;
}

function comboPage(from, to) {
  const { match, adapters } = compare(from, to);
  const headlines = {
    "exact-match": `You’re all set. Plugs from ${named(from)} work just fine in ${named(to)}`,
    "partial-match": `Plugs from ${named(from)} won’t always work in ${named(to)}`,
    "no-match": `Plugs from ${named(from)} won’t work in ${named(to)}`,
  };
  const converter = needsConverter(from, to)
    ? `<section class="voltage-converter wrapper">
        <h2>You might also need a voltage converter</h2>
        <p>The voltage in ${named(to)} is ${to.voltages[0]}V. In ${named(from)} it’s ${from.voltages[0]}V.</p>
        ${converterAdvice}
      </section>`
    : "";

  document.title = `${from.name} to ${to.name} – whatplug.global`;
  document.body.className = match;
  page.innerHTML = `
    <div class="lede">
      ${header(to)}
      ${headline(headlines[match])}
      ${electricals(pictures(from, "plugs", true) + pictures(to, "sockets", true))}
    </div>
    <div class="secondary">${adapterList(adapters)}${converter}</div>`;
}

function countryPage(country, direction) {
  const leaving = direction === "from";
  document.title = `${country.name} – whatplug.global`;
  document.body.className = "";
  page.innerHTML = `
    <div class="lede">
      ${header(country)}
      ${headline(`${leaving ? "Plugs" : "Power outlets"} in ${named(country)} look like&nbsp;this`)}
      ${electricals(pictures(country, leaving ? "plugs" : "sockets", false))}
    </div>
    <div class="secondary">
      <section class="wrapper">
        <h2>Find out if you need a power adapter</h2>
        <div id="form"></div>
      </section>
      <section class="wrapper">
        <h2>The voltage in ${named(country)} is ${country.voltages[0]}V</h2>
        ${converterAdvice}
      </section>
    </div>`;
  countryForm(leaving ? { from: country } : { to: country });
}

function homePage() {
  const globe = Object.values(globes)[Math.floor(Math.random() * 3)];
  document.title = "whatplug.global";
  document.body.className = "home";
  page.innerHTML = `
    <div class="lede">
      <header class="wrapper">
        <span class="emojis">⚡${globe}</span>
        <h1>whatplug.global</h1>
      </header>
      <section class="headline wrapper">
        <p>whatplug.global is the best place to find out about plugs, sockets and power adapters around the world.</p>
      </section>
      <section class="wrapper" id="form"></section>
    </div>`;
  countryForm({});
}

// Asks for whichever of from and to isn't already known
function countryForm(known) {
  const form = document.createElement("form");
  const fields = {};
  for (const direction of ["from", "to"]) {
    if (known[direction]) continue;
    const label = document.createElement("label");
    label.htmlFor = `country-${direction}`;
    label.innerHTML = `What country are you travelling <strong>${direction}</strong>?`;
    fields[direction] = combobox(label.htmlFor, countries.filter((c) => c !== known.from && c !== known.to));
    form.append(label, fields[direction].element);
  }
  form.insertAdjacentHTML("beforeend", `
    <p class="error-message" role="alert"></p>
    <p><input type="submit" class="button" value="Go"></p>`);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const from = known.from || fields.from.country();
    const to = known.to || fields.to.country();
    const unknown = Object.values(fields).some((field) => !field.isBlank() && !field.country());
    const alone = known.from || known.to;

    let error = "";
    if (unknown) error = "We don’t recognise that country. Try picking one from the list";
    else if (alone ? !(from && to) : !(from || to)) error = "Please enter a country";
    else if (from === to) error = "Please enter different countries for where you’re travelling from and to";

    const message = form.querySelector(".error-message");
    message.textContent = error;
    message.style.display = error ? "block" : "none";
    if (!error) go(address(from, to));
  });
  document.getElementById("form").append(form);
}

function show() {
  const params = new URLSearchParams(location.search);
  const from = find(params.get("from"));
  const to = find(params.get("to"));
  if (from && to && from !== to) comboPage(from, to);
  else if (from) countryPage(from, "from");
  else if (to) countryPage(to, "to");
  else homePage();
}

function go(url) {
  history.pushState(null, "", url);
  show();
  scrollTo(0, 0);
}

addEventListener("popstate", show);
show();
