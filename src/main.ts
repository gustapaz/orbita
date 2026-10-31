import "./style.css";
import {
  worlds,
  worldById,
  tours,
  emptyJournal,
  parseJournal,
  journalText,
} from "./data";
import type { Journal } from "./data";
const $ = <T extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as T;
let journal: Journal = emptyJournal(),
  selected = 1,
  tour: { index: number; step: number } | null = null;
const storageKey = "orbita:journal:1";
try {
  const raw = localStorage.getItem(storageKey);
  journal = parseJournal(raw) || emptyJournal();
  if (raw && !parseJournal(raw))
    notify("O caderno salvo não pôde ser lido. Um novo arquivo foi aberto.");
} catch {
  notify("Armazenamento indisponível. O caderno ficará somente nesta visita.");
}
let scene: Awaited<
  ReturnType<(typeof import("./scene"))["createScene"]>
> | null = null;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let paused = reduced.matches;
const modal = $<HTMLDialogElement>("modal");
var toastTimer: ReturnType<typeof setTimeout> | undefined;
function notify(message: string) {
  clearTimeout(toastTimer);
  $("status").textContent = message;
  $("status").hidden = false;
  toastTimer = setTimeout(() => {
    $("status").hidden = true;
  }, 7000);
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(journal));
  } catch {
    notify(
      "Não foi possível salvar neste navegador. Exporte o caderno para guardar as anotações.",
    );
  }
}
function renderRail() {
  const query = $<HTMLInputElement>("search")
    .value.trim()
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
  const shown = worlds.filter((w) =>
    `${w.name} ${w.type}`
      .toLocaleLowerCase("pt-BR")
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .includes(query),
  );
  const list = $("world-list");
  list.replaceChildren();
  for (const w of shown) {
    const i = worlds.indexOf(w),
      li = document.createElement("li"),
      b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `Explorar ${w.name}`);
    b.setAttribute("aria-current", String(i === selected));
    b.style.setProperty("--planet", w.color);
    b.innerHTML = `<span class="planet-dot" aria-hidden="true"></span><span class="rail-number">${String(i + 1).padStart(2, "0")}</span><strong></strong><span class="rail-visited">${journal.visited.includes(w.id) ? "VISTO" : "EXPLORAR"}</span>`;
    b.querySelector("strong")!.textContent = w.name;
    b.onclick = () => {
      tour = null;
      renderTour();
      select(i);
    };
    li.append(b);
    list.append(li);
  }
  $("no-results").hidden = shown.length > 0;
}
function select(index: number, hash = true) {
  selected = index;
  const w = worlds[index];
  $("world-name").textContent = w.name;
  $("world-alias").textContent = w.alias;
  $("world-index").textContent = `${String(index + 1).padStart(2, "0")} / 08`;
  $("world-type").textContent = `MUNDO ${w.type.toLocaleUpperCase("pt-BR")}`;
  $("description").textContent = w.description;
  $("radius").textContent = `${w.radius.toLocaleString("pt-BR")} × Íris`;
  $("year").textContent = `${w.year.toLocaleString("pt-BR")} dias`;
  $("temp").textContent = `${w.temp} °C`;
  $("moons").textContent = String(w.moons);
  $("terrain").textContent = w.terrain;
  $("space").setAttribute(
    "aria-label",
    `Representação artística tridimensional de ${w.name}. ${w.description}`,
  );
  $("space").style.setProperty("--world", w.color);
  document.documentElement.style.setProperty("--accent", w.accent);
  journal.visited = [...new Set([...journal.visited, w.id])];
  save();
  $("visit-count").textContent = `${journal.visited.length}/8`;
  renderFavorite();
  renderRail();
  scene?.select(index);
  if (hash) history.replaceState(null, "", `#${w.id}`);
}
function renderFavorite() {
  const yes = journal.favorites.includes(worlds[selected].id);
  $("favorite").textContent = yes ? "★ Guardado" : "☆ Guardar";
  $("favorite").setAttribute("aria-pressed", String(yes));
}
function open(html: string) {
  $("modal-body").innerHTML = html;
  modal.showModal();
}
function options(value: string) {
  return worlds
    .map(
      (w) =>
        `<option value="${w.id}" ${w.id === value ? "selected" : ""}>${w.name}</option>`,
    )
    .join("");
}
function download() {
  const a = document.createElement("a"),
    url = URL.createObjectURL(
      new Blob([journalText(journal)], { type: "text/plain;charset=utf-8" }),
    );
  a.href = url;
  a.download = "orbita-caderno.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify("Caderno exportado em texto.");
}
function renderTour() {
  const banner = $("tour-banner");
  banner.hidden = !tour;
  if (!tour) return;
  const t = tours[tour.index];
  $("tour-note").textContent = `${tour.step + 1}/3 · ${t.notes[tour.step]}`;
  $("tour-next").textContent =
    tour.step === 2 ? "Concluir expedição ✓" : "Próxima parada →";
}
$("surface").onclick = () => {
  scene?.mode(false);
  $("surface").setAttribute("aria-pressed", "true");
  $("system").setAttribute("aria-pressed", "false");
  $("space").classList.remove("system-mode");
  $("scene-hint").textContent =
    "Arraste para mudar o ponto de vista. Use a lista abaixo para trocar de mundo.";
};
$("system").onclick = () => {
  scene?.mode(true);
  $("system").setAttribute("aria-pressed", "true");
  $("surface").setAttribute("aria-pressed", "false");
  $("space").classList.add("system-mode");
  $("scene-hint").textContent =
    "Visão artística, fora de escala. Selecione também pelos botões da lista.";
};
function renderPause() {
  $("pause").textContent = paused ? "Retomar rotação" : "Pausar rotação";
  $("pause").setAttribute("aria-pressed", String(paused));
  scene?.pause(paused);
}
$("pause").onclick = () => {
  paused = !paused;
  renderPause();
};
$("reset").onclick = () => scene?.reset();
reduced.addEventListener("change", (e) => {
  paused = e.matches;
  renderPause();
});
$("favorite").onclick = () => {
  const id = worlds[selected].id;
  journal.favorites = journal.favorites.includes(id)
    ? journal.favorites.filter((x) => x !== id)
    : [...journal.favorites, id];
  save();
  renderFavorite();
};
$("search").oninput = renderRail;
$("modal-close").onclick = () => modal.close();
$("about-open").onclick = () =>
  open(
    `<h2 id="modal-title">Um atlas do que poderia ser.</h2><p>Órbita é um pequeno observatório de ficção. Os oito mundos, seus dados e os registros da estação Aurora foram inventados para esta experiência.</p><p>Arraste o planeta para mudar o olhar, troque para a visão do sistema ou escolha uma expedição. Todos os mundos podem ser acessados pela lista, com teclado ou toque.</p><p>As distâncias, posições, cores e velocidades são artísticas. Isto não é um simulador científico, uma efeméride ou um catálogo de exoplanetas reais.</p><p>Seu caderno fica neste navegador. Não há conta, API ou sincronização. Nenhuma imagem da NASA foi utilizada; as texturas são geradas localmente.</p>`,
  );
$("note-open").onclick = () => {
  const w = worlds[selected];
  open(
    `<p class="kicker">FICHA ${String(selected + 1).padStart(2, "0")} · ${w.type}</p><h2 id="modal-title">${w.name}, de perto.</h2><p class="discovery">${w.discovery}</p><form id="note-form"><label for="note">O que você imaginou aqui?</label><textarea id="note" maxlength="280" rows="4" placeholder="Uma cor, uma ideia, uma história…"></textarea><p class="fine">Até 280 caracteres. Anotação salva só neste navegador.</p><button class="accent-button" type="submit">Salvar anotação</button></form>`,
  );
  $<HTMLTextAreaElement>("note").value = journal.notes[w.id] || "";
  $("note-form").onsubmit = (e) => {
    e.preventDefault();
    const v = $<HTMLTextAreaElement>("note").value.trim();
    if (v) journal.notes[w.id] = v;
    else delete journal.notes[w.id];
    save();
    modal.close();
    notify("Anotação guardada no seu caderno.");
  };
};
$("journal-open").onclick = () => {
  open(
    `<p class="kicker">${journal.visited.length} DE 8 MUNDOS VISITADOS</p><h2 id="modal-title">Seu caderno de bordo.</h2><p>Uma coleção dos lugares por onde seu olhar passou.</p><div id="journal-entries"></div><button id="download" class="accent-button">Baixar caderno .txt ↓</button><p class="fine">O TXT é um registro para leitura, não um arquivo de restauração.</p>`,
  );
  const entries = $("journal-entries");
  for (const w of worlds.filter((w) => journal.visited.includes(w.id))) {
    const a = document.createElement("article");
    a.className = "journal-entry";
    const h = document.createElement("h3");
    h.textContent = `${w.name}${journal.favorites.includes(w.id) ? " ★" : ""}`;
    const p = document.createElement("p");
    p.textContent =
      journal.notes[w.id] ||
      "Ainda sem anotação. Abra a ficha deste mundo para escrever.";
    const b = document.createElement("button");
    b.textContent = `Voltar a ${w.name} ↗`;
    b.onclick = () => {
      select(worlds.indexOf(w));
      modal.close();
    };
    a.append(h, p, b);
    entries.append(a);
  }
  $("download").onclick = download;
};
$("compare-open").onclick = () => {
  open(
    `<p class="kicker">DADOS INVENTADOS · MESMA UNIDADE</p><h2 id="modal-title">Dois mundos, outro olhar.</h2><div class="compare-selectors"><label>Mundo A<select id="compare-a">${options(worlds[selected].id)}</select></label><label>Mundo B<select id="compare-b">${options(worlds[(selected + 1) % 8].id)}</select></label></div><div id="comparison"></div><p class="fine">Valores ficcionais. Raio expresso em relação a Íris; duração em dias imaginários de 24 horas. O desenho 3D não usa estas proporções.</p>`,
  );
  const update = () => {
    const a = worldById($<HTMLSelectElement>("compare-a").value)!,
      b = worldById($<HTMLSelectElement>("compare-b").value)!;
    const rows = [
      ["Tipo", a.type, b.type],
      ["Raio relativo", `${a.radius} × Íris`, `${b.radius} × Íris`],
      ["Volta à estrela", `${a.year} dias`, `${b.year} dias`],
      ["Temperatura", `${a.temp} °C`, `${b.temp} °C`],
      ["Luas", a.moons, b.moons],
    ];
    $("comparison").innerHTML =
      `<table><caption class="sr-only">Comparação entre ${a.name} e ${b.name}</caption><thead><tr><th scope="col">Característica</th><th scope="col">${a.name}</th><th scope="col">${b.name}</th></tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table>`;
  };
  $("compare-a").onchange = update;
  $("compare-b").onchange = update;
  update();
};
$("tour-open").onclick = () => {
  open(
    `<p class="kicker">TRÊS FORMAS DE COMEÇAR</p><h2 id="modal-title">Siga uma curiosidade.</h2><div class="tour-options">${tours.map((t, i) => `<button data-tour="${i}"><span>0${i + 1} / 3 PARADAS</span><strong>${t.name}</strong><small>${t.subtitle} ↗</small></button>`).join("")}</div>`,
  );
  document.querySelectorAll<HTMLButtonElement>("[data-tour]").forEach(
    (b) =>
      (b.onclick = () => {
        tour = { index: Number(b.dataset.tour), step: 0 };
        const id = tours[tour.index].ids[0];
        select(worlds.findIndex((w) => w.id === id));
        renderTour();
        modal.close();
      }),
  );
};
$("tour-next").onclick = () => {
  if (!tour) return;
  if (tour.step === 2) {
    tour = null;
    renderTour();
    notify("Expedição concluída. Os mundos visitados estão no seu caderno.");
    return;
  }
  tour.step++;
  select(worlds.findIndex((w) => w.id === tours[tour!.index].ids[tour!.step]));
  renderTour();
};
$("tour-stop").onclick = () => {
  tour = null;
  renderTour();
  notify("Expedição encerrada. Continue explorando livremente.");
};
window.addEventListener("hashchange", () => {
  const i = worlds.findIndex((w) => w.id === location.hash.slice(1));
  if (i >= 0) {
    tour = null;
    renderTour();
    select(i, false);
  }
});
const initial = worlds.findIndex((w) => w.id === location.hash.slice(1));
select(initial < 0 ? 1 : initial);
renderPause();
import("./scene")
  .then(({ createScene }) => {
    try {
      scene = createScene($("space"), (id) =>
        select(worlds.findIndex((w) => w.id === id)),
      );
      scene.select(selected);
      scene.pause(paused);
      if ($("system").getAttribute("aria-pressed") === "true") scene.mode(true);
      $("space").classList.add("ready");
    } catch {
      notify(
        "O modo 3D não está disponível. O atlas, as comparações e o caderno continuam funcionando.",
      );
    }
  })
  .catch(() =>
    notify(
      "O 3D não pôde carregar. Continue explorando pelas fichas e pela lista.",
    ),
  );
