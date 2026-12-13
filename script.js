
const screen = document.getElementById("screen");

const pages = {
  home: `
    <div style="padding:24px 0 0">
      <div class="eyebrow">UM UNIVERSO PARA EXPLORAR</div>

      <h1>
        Entrelinhas.<br>
        <em>Leia. Escolha. Descubra.</em>
      </h1>

      <p>
        Um espaço para descobrir histórias, acompanhar leituras
        e explorar diferentes caminhos.
      </p>

      <button class="cta" data-go="library">
        Explorar biblioteca →
      </button>
    </div>

    <div class="section-title">✧ &nbsp; Novas histórias em breve</div>

    <p>
      Estamos preparando este espaço para receber as primeiras
      histórias da plataforma. Em breve, você poderá explorá-las por aqui.
    </p>
  `,

  library: `
    <div class="eyebrow">ENCONTRE SUA PRÓXIMA LEITURA</div>

    <h1>Biblioteca</h1>

    <p>
      Todas as histórias da plataforma estarão reunidas aqui.
    </p>

    <div class="story" style="margin-top:30px">
      <small>BIBLIOTECA EM PREPARAÇÃO</small>
      <strong>As histórias estão chegando.</strong>
      <p>
        Ainda não há histórias publicadas. Quando uma nova história
        for adicionada, ela aparecerá aqui.
      </p>
    </div>
  `,

  readings: `
    <div class="eyebrow">SEU ESPAÇO DE LEITURA</div>

    <h1>Minhas leituras</h1>

    <p>
      Aqui você poderá acompanhar as histórias que começou
      e encontrar aquelas que já terminou.
    </p>

    <div class="story" style="margin-top:25px">
      <small>AINDA SEM LEITURAS</small>
      <strong>Seu espaço começa aqui.</strong>
      <p>
        Quando você começar a ler uma história, ela aparecerá nesta área.
      </p>
    </div>
  `
};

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
  }
});

showPage("home");
