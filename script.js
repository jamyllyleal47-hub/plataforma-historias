const screen = document.getElementById("screen");

let chapter = 1;
let currentScreen = "home";

const pages = {
  home: `
    <div style="padding:24px 0 0">
      <div class="eyebrow">UM UNIVERSO PARA EXPLORAR</div>

      <h1>
        Entrelinhas.<br>
        <em>Leia. Escolha. Descubra.</em>
      </h1>

      <p>
        Entre em novas histórias e descubra para onde
        suas escolhas podem levar.
      </p>

      <button class="cta" data-go="library">
        Explorar biblioteca →
      </button>
    </div>

    <div class="section-title">✧ &nbsp; Para descobrir</div>

    <div class="cards">
      <div class="story">
        <small>FANTASIA</small>
        <strong>O último reino</strong>
        <button data-go="reading">Conhecer história →</button>
      </div>

      <div class="story">
        <small>ROMANCE</small>
        <strong>Cartas que ficaram</strong>
        <button data-go="reading">Conhecer história →</button>
      </div>

      <div class="story">
        <small>MISTÉRIO</small>
        <strong>Depois da névoa</strong>
        <button data-go="reading">Conhecer história →</button>
      </div>
    </div>
  `,

  library: `
    <div class="eyebrow">ENCONTRE SUA PRÓXIMA LEITURA</div>

    <h1>Biblioteca</h1>

    <p>
      Histórias para explorar no seu próprio ritmo.
    </p>

    <div class="cards" style="margin-top:30px">
      <div class="story">
        <small>FANTASIA</small>
        <strong>O último reino</strong>
        <button data-go="reading">Abrir história →</button>
      </div>

      <div class="story">
        <small>ROMANCE</small>
        <strong>Cartas que ficaram</strong>
        <button data-go="reading">Abrir história →</button>
      </div>

      <div class="story">
        <small>MISTÉRIO</small>
        <strong>Depois da névoa</strong>
        <button data-go="reading">Abrir história →</button>
      </div>
    </div>
  `,

  reading: `
    <div class="reader">
      <div class="muted">
        O ÚLTIMO REINO · CAPÍTULO ${chapter}
      </div>

      <h2>
        ${chapter === 1 ? "A porta entreaberta" : "O caminho adiante"}
      </h2>

      <div class="reader-text">
        <p>
          A chuva cobria as ruas enquanto você se aproximava
          do antigo portão. Havia algo diferente naquela noite.
          Uma luz fraca aparecia por trás das janelas.
        </p>

        <p>
          Você poderia seguir em frente ou parar para descobrir
          de onde vinha aquela luz. Pela primeira vez,
          a decisão parecia realmente sua.
        </p>
      </div>

      <div class="reader-controls">
        <button data-chapter="prev">← Voltar</button>
        <button data-chapter="next">Continuar →</button>
      </div>
    </div>
  `,

  readings: `
    <div class="eyebrow">SEU ESPAÇO DE LEITURA</div>

    <h1>Minhas leituras</h1>

    <p>Continue de onde parou.</p>

    <div class="story" style="margin-top:25px">
      <small>EM ANDAMENTO</small>
      <strong>O último reino</strong>
      <span class="muted">Capítulo ${chapter}</span>
      <button data-go="reading">Continuar leitura →</button>
    </div>
  `
};

function showPage(name) {
  currentScreen = name;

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

  const chapterButton = event.target.closest("[data-chapter]");

  if (chapterButton) {
    if (chapterButton.dataset.chapter === "next") {
      chapter++;
    } else {
      chapter = Math.max(1, chapter - 1);
    }

    showPage("reading");
  }
});

showPage("home");