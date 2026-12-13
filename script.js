

const screen = document.getElementById("screen");

const stories = [
  {
    title: "O Último Reino",
    genre: "Fantasia",
    author: "Você",
    status: "Em desenvolvimento"
  },
  {
    title: "Cartas que Ficaram",
    genre: "Romance",
    author: "Você",
    status: "Em desenvolvimento"
  },
  {
    title: "Depois da Névoa",
    genre: "Mistério",
    author: "Você",
    status: "Em desenvolvimento"
  }
];

const availableGenres = [
  "Ação",
  "Aventura",
  "Comédia",
  "Cotidiano",
  "Distopia",
  "Drama",
  "Fantasia",
  "Ficção científica",
  "Mistério",
  "Policial",
  "Romance",
  "Sobrenatural",
  "Suspense",
  "Terror"
];

function getGenres() {
  return [...new Set([
    ...availableGenres,
    ...stories.map(story => story.genre)
  ])].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

const pages = {
  home: `
    <div style="padding:24px 0 0">
      <div class="eyebrow">UM UNIVERSO PARA EXPLORAR</div>
      <h1>Entrelinhas.<br><em>Leia. Escolha. Descubra.</em></h1>
      <p>Um espaço para descobrir histórias, acompanhar leituras e explorar diferentes caminhos.</p>
      <button class="cta" data-go="library">Explorar biblioteca →</button>
    </div>

    <section class="recommendations">
      <div class="recommendations-heading">
        <div>
          <div class="eyebrow">ESCOLHAS DO ENTRELINHAS</div>
          <h2 class="section-title">Recomendados</h2>
        </div>

        <div class="carousel-controls">
          <button class="carousel-arrow" data-carousel="prev" aria-label="Anteriores">‹</button>
          <button class="carousel-arrow" data-carousel="next" aria-label="Próximos">›</button>
        </div>
      </div>

      <div class="recommendation-track" id="recommendation-track">
        ${stories.map(story => `
          <article class="recommendation-card">
            <div class="recommendation-cover">
              <span>${story.genre}</span>
              <strong>${story.title}</strong>
              <small>ENTRELINHAS</small>
            </div>
            <div class="recommendation-info">
              <strong>${story.title}</strong>
              <span>${story.genre} · ${story.status}</span>
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `,

  library: `
    <div class="eyebrow">ENCONTRE SUA PRÓXIMA LEITURA</div>
    <h1>Biblioteca</h1>
    <p>Pesquise pelo título ou autor e filtre as histórias por gênero.</p>

    <div class="library-filters">
      <label>
        <span>PESQUISAR</span>
        <input id="story-search" type="search" placeholder="Título ou autor...">
      </label>

      <label>
        <span>GÊNERO</span>
        <select id="genre-filter">
          <option value="todos">Todos os gêneros</option>
          ${getGenres().map(genre =>
            `<option value="${genre}">${genre}</option>`
          ).join("")}
        </select>
      </label>
    </div>

    <div id="results-count" class="results-count"></div>
    <div class="cards" id="story-results"></div>
  `,

  readings: `
    <div class="eyebrow">SEU ESPAÇO DE LEITURA</div>
    <h1>Minhas leituras</h1>
    <p>Aqui você poderá acompanhar as histórias que começou e encontrar aquelas que já terminou.</p>

    <div class="story" style="margin-top:25px">
      <small>AINDA SEM LEITURAS</small>
      <strong>Seu espaço começa aqui.</strong>
      <p>Quando você começar a ler uma história, ela aparecerá nesta área.</p>
    </div>
  `
};

function renderStories() {
  const searchInput = document.getElementById("story-search");
  const genreSelect = document.getElementById("genre-filter");
  const results = document.getElementById("story-results");
  const count = document.getElementById("results-count");

  if (!searchInput || !genreSelect || !results || !count) return;

  const term = searchInput.value.trim().toLowerCase();
  const selectedGenre = genreSelect.value;

  const filtered = stories.filter(story => {
    const matchesText =
      story.title.toLowerCase().includes(term) ||
      story.author.toLowerCase().includes(term);

    const matchesGenre =
      selectedGenre === "todos" ||
      story.genre === selectedGenre;

    return matchesText && matchesGenre;
  });

  count.textContent = filtered.length === 1
    ? "1 história encontrada"
    : filtered.length + " histórias encontradas";

  if (filtered.length === 0) {
    results.innerHTML =
      "<p>Nenhuma história encontrada. Tente outro título ou gênero.</p>";
    return;
  }

  results.innerHTML = filtered.map(story => `
    <article class="story">
      <small>${story.genre.toUpperCase()}</small>
      <strong>${story.title}</strong>
      <span>Autoria: ${story.author}</span>
      <span>${story.status}</span>
    </article>
  `).join("");
}

function showPage(name) {
  screen.classList.remove("page");
  void screen.offsetWidth;

  screen.innerHTML = pages[name] || pages.home;
  screen.classList.add("page");

  document.querySelectorAll(".nav").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.screen === name
    );
  });

  if (name === "library") {
    renderStories();

    document.getElementById("story-search")
      .addEventListener("input", renderStories);

    document.getElementById("genre-filter")
      .addEventListener("change", renderStories);
  }
}

document.addEventListener("click", function(event) {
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

  const carouselButton = event.target.closest("[data-carousel]");

  if (carouselButton) {
    const track = document.getElementById("recommendation-track");
    if (!track) return;

    const direction =
      carouselButton.dataset.carousel === "next" ? 1 : -1;

    const card = track.querySelector(".recommendation-card");
    const distance = card
      ? card.getBoundingClientRect().width + 16
      : 260;

    track.scrollBy({
      left: direction * distance,
      behavior: "smooth"
    });
  }
});

showPage("home");
