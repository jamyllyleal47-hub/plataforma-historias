
import { stories } from "./stories.js";
import { getGenres, searchStories } from "./library.js";
import { renderStoryDetails } from "./reader.js";
import { openMainStory } from "./main-story.js";

const screen = document.getElementById("screen");

let searchTerm = "";
let selectedGenre = "todos";

export function showPage(name) {
  if (name === "home") {
    screen.innerHTML = `
      <div class="eyebrow">UM UNIVERSO PARA EXPLORAR</div>
      <h1>Entrelinhas.<br><em>Leia. Escolha. Descubra.</em></h1>
      <p>Um espaço para descobrir histórias, acompanhar leituras e explorar diferentes caminhos.</p>
      <button class="cta" data-go="library">Explorar biblioteca →</button>

      <section style="margin-top:38px;border:1px solid #80516a;border-radius:16px;padding:22px;background:linear-gradient(135deg,#51243b,#24101d)">
        <div class="eyebrow">DESTAQUE · HISTÓRIA INTERATIVA</div>
        <h2 style="font:clamp(27px,5vw,40px) Georgia,serif;font-weight:400;margin:10px 0;color:#fff0f4">L'HEURE ZÉRO</h2>
        <p>Um convite. Uma instituição. Um horário que parece não avançar. Em Valmont, nem tudo é o que parece.</p>
        <button class="cta" data-main-story>Entrar em Valmont →</button>
      </section>

      <section class="recommendations">
        <div class="recommendations-heading">
          <div>
            <div class="eyebrow">ESCOLHAS DO ENTRELINHAS</div>
            <h2 class="section-title">Recomendados</h2>
          </div>
          <div class="carousel-controls">
            <button class="carousel-arrow" data-carousel="prev">‹</button>
            <button class="carousel-arrow" data-carousel="next">›</button>
          </div>
        </div>

        <div class="recommendation-track" id="recommendation-track">
          ${stories.map(story => `
            <article class="recommendation-card" data-story="${story.id}">
              <div class="recommendation-cover">
                <span>${story.genre}</span>
                <strong>${story.title}</strong>
                <small>ENTRELINHAS</small>
              </div>
              <div class="recommendation-info">
                <strong>${story.title}</strong>
                <small>${story.genre} · ${story.status}</small>
              </div>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  if (name === "library") {
    screen.innerHTML = `
      <div class="eyebrow">ENCONTRE SUA PRÓXIMA LEITURA</div>
      <h1>Biblioteca</h1>
      <p>Pesquise pelo título ou autor e descubra novas histórias.</p>

      <div class="library-filters">
        <label>
          <span>PESQUISAR</span>
          <input id="story-search" placeholder="Título ou autor..." value="${searchTerm}">
        </label>
        <label>
          <span>GÊNERO</span>
          <select id="genre-filter">
            <option value="todos">Todos os gêneros</option>
            ${getGenres().map(genre =>
              `<option value="${genre}" ${genre === selectedGenre ? "selected" : ""}>${genre}</option>`
            ).join("")}
          </select>
        </label>
      </div>

      <div id="results-count" class="results-count"></div>
      <div id="story-results" class="cards"></div>
    `;

    const update = () => {
      searchTerm = document.getElementById("story-search").value;
      selectedGenre = document.getElementById("genre-filter").value;

      const results = searchStories(searchTerm, selectedGenre);
      document.getElementById("results-count").textContent =
        `${results.length} história(s) encontrada(s)`;

      document.getElementById("story-results").innerHTML =
        results.length
          ? results.map(story => `
              <article class="story">
                <small>${story.genre.toUpperCase()}</small>
                <strong>${story.title}</strong>
                <span>Autoria: ${story.author}</span>
                <span>${story.status}</span>
                <button data-story="${story.id}">Ver história →</button>
              </article>
            `).join("")
          : "<p>Nenhuma história encontrada.</p>";
    };

    document.getElementById("story-search").addEventListener("input", update);
    document.getElementById("genre-filter").addEventListener("change", update);
    update();
  }

  if (name === "readings") {
    screen.innerHTML = `
      <div class="eyebrow">SEU ESPAÇO DE LEITURA</div>
      <h1>Minhas leituras</h1>
      <p>As histórias que você começar a ler aparecerão aqui.</p>
    `;
  }

  document.querySelectorAll(".nav").forEach(button => {
    button.classList.toggle("active", button.dataset.screen === name);
  });

  screen.classList.remove("page");
  void screen.offsetWidth;
  screen.classList.add("page");
}

function openStory(id) {
  const story = stories.find(item => item.id === id);
  if (!story) return;

  screen.innerHTML = `
    <button class="story-back" data-go="library">← Voltar à biblioteca</button>
    ${renderStoryDetails(story)}
  `;

  document.querySelectorAll(".nav").forEach(button =>
    button.classList.remove("active")
  );

  screen.classList.remove("page");
  void screen.offsetWidth;
  screen.classList.add("page");
}

document.addEventListener("click", event => {
  const mainStoryButton = event.target.closest("[data-main-story]");
  if (mainStoryButton) {
    openMainStory(screen);
    document.querySelectorAll(".nav").forEach(button =>
      button.classList.remove("active")
    );
    return;
  }

  const storyButton = event.target.closest("[data-story]");
  if (storyButton) {
    openStory(storyButton.dataset.story);
    return;
  }

  const navigation = event.target.closest("[data-screen]");
  if (navigation) {
    showPage(navigation.dataset.screen);
    return;
  }

  const destination = event.target.closest("[data-go]");
  if (destination) {
    showPage(destination.dataset.go);
    return;
  }

  const arrow = event.target.closest("[data-carousel]");
  if (arrow) {
    const track = document.getElementById("recommendation-track");
    const card = track?.querySelector(".recommendation-card");
    if (!track || !card) return;

    const direction = arrow.dataset.carousel === "next" ? 1 : -1;
    track.scrollBy({
      left: direction * (card.offsetWidth + 18),
      behavior: "smooth"
    });
  }
});

window.addEventListener("entrelinhas-home", () => showPage("home"));

showPage("home");
