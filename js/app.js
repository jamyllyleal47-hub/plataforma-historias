
import { stories } from "./stories.js";
import { getGenres, searchStories } from "./library.js";
import { renderStoryDetails } from "./reader.js";

const screen = document.getElementById("screen");

export function showPage(name) {
  if (name === "home") {
    screen.innerHTML = `
      <div class="eyebrow">UM UNIVERSO PARA EXPLORAR</div>
      <h1>Entrelinhas.<br><em>Leia. Escolha. Descubra.</em></h1>
      <p>Um espaço para descobrir histórias e explorar diferentes caminhos.</p>
      <button class="cta" data-screen="library">Explorar biblioteca →</button>
    `;
  }

  if (name === "library") {
    screen.innerHTML = `
      <div class="eyebrow">ENCONTRE SUA PRÓXIMA LEITURA</div>
      <h1>Biblioteca</h1>

      <div class="library-filters">
        <input id="story-search" placeholder="Título ou autor...">
        <select id="genre-filter">
          <option value="todos">Todos os gêneros</option>
          ${getGenres().map(g => `<option value="${g}">${g}</option>`).join("")}
        </select>
      </div>

      <div id="story-results" class="cards"></div>
    `;

    const update = () => {
      const results = searchStories(
        document.getElementById("story-search").value,
        document.getElementById("genre-filter").value
      );

      document.getElementById("story-results").innerHTML =
        results.map(story => `
          <article class="story">
            <small>${story.genre}</small>
            <strong>${story.title}</strong>
            <button data-story="${story.id}">Ver história →</button>
          </article>
        `).join("");
    };

    document.getElementById("story-search").addEventListener("input", update);
    document.getElementById("genre-filter").addEventListener("change", update);
    update();
  }

  if (name === "readings") {
    screen.innerHTML = `
      <div class="eyebrow">SEU ESPAÇO DE LEITURA</div>
      <h1>Minhas leituras</h1>
      <p>Suas histórias iniciadas aparecerão aqui.</p>
    `;
  }

  document.querySelectorAll(".nav").forEach(button => {
    button.classList.toggle("active", button.dataset.screen === name);
  });
}

document.addEventListener("click", event => {
  const storyButton = event.target.closest("[data-story]");

  if (storyButton) {
    const story = stories.find(item => item.id === storyButton.dataset.story);
    if (story) {
      screen.innerHTML = renderStoryDetails(story);
      document.querySelectorAll(".nav").forEach(button => button.classList.remove("active"));
    }
    return;
  }

  const navigation = event.target.closest("[data-screen]");

  if (navigation) {
    showPage(navigation.dataset.screen);
  }
});

showPage("home");
