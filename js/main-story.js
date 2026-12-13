
const style = `
.main-story { max-width: 850px; margin: 0 auto; }
.main-story .ms-cover { min-height: 430px; padding: 45px 25px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; border:1px solid #80516a; border-radius:18px; background:radial-gradient(ellipse at 50% 15%,#71364f 0%,#351626 48%,#1b0b15 100%); position:relative; overflow:hidden; }
.ms-symbol { color:#d9a6b9; font-size:34px; letter-spacing:12px; margin-bottom:35px; }
.ms-kicker { color:#d9a6b9; font:10px Arial,sans-serif; letter-spacing:4px; }
.ms-title { font:clamp(37px,8vw,68px) Georgia,serif; letter-spacing:3px; color:#fff0f4; margin:18px 0; }
.ms-subtitle { color:#d7b5c2; font:italic 16px Georgia,serif; }
.ms-rule { width:65px; border:0; border-top:1px solid #b77a91; margin:28px auto; }
.ms-description { max-width:520px; line-height:1.8; color:#e0c7d0; }
.ms-button { border:1px solid #bd8199; background:#783d58; color:white; border-radius:30px; padding:14px 24px; margin-top:22px; font:13px Arial,sans-serif; letter-spacing:1px; }
.ms-button:hover { background:#99516f; }
.ms-back { background:transparent; color:#d9a6b9; border:0; padding:10px 0; margin-bottom:20px; }
.ms-panel { border:1px solid #704056; border-radius:16px; padding:25px; background:linear-gradient(145deg,#3b1c2d,#24101d); }
.ms-panel h2 { font:30px Georgia,serif; font-weight:400; margin:8px 0 20px; }
.ms-field { display:block; margin:18px 0; }
.ms-field span { display:block; color:#d9a6b9; font:10px Arial,sans-serif; letter-spacing:2px; margin-bottom:9px; }
.ms-field input,.ms-field select { width:100%; padding:14px; border:1px solid #80516a; border-radius:10px; background:#24101d; color:#fff0f4; font:14px Arial,sans-serif; }
.ms-hint { color:#bd9aaa; font:12px/1.6 Arial,sans-serif; }
.ms-story { max-width:680px; margin:25px auto; }
.ms-progress { color:#d9a6b9; font:10px Arial,sans-serif; letter-spacing:2px; margin-bottom:15px; }
.ms-chapter-title { font:clamp(29px,6vw,43px) Georgia,serif; font-weight:400; margin:8px 0 25px; }
.ms-prose { color:#f0dce3; font:17px/1.95 Georgia,serif; }
.ms-prose p { color:inherit; font:inherit; margin:0 0 19px; }
.ms-choice-title { color:#d9a6b9; font:11px Arial,sans-serif; letter-spacing:2px; margin:35px 0 13px; }
.ms-choice { display:block; width:100%; text-align:left; border:1px solid #80516a; border-radius:12px; padding:17px; margin:10px 0; color:#f5e6e7; background:#351626; font:15px/1.5 Georgia,serif; }
.ms-choice:hover { border-color:#e1a9bf; background:#51243b; }
.ms-choice small { display:block; color:#c99aad; font:11px Arial,sans-serif; margin-top:6px; }
.ms-end-note { border-left:2px solid #bd8199; padding:12px 17px; margin:25px 0; color:#d9b7c5; font:italic 15px/1.7 Georgia,serif; }
.ms-footer { color:#a98091; font:11px Arial,sans-serif; text-align:center; margin:35px 0 10px; }
@media(max-width:650px) { .main-story .ms-cover { min-height:390px; padding:30px 17px; } .ms-panel { padding:19px; } .ms-prose { font-size:16px; line-height:1.85; } }
`;

const namesByClass = {
  "Alta": "Valentina",
  "Média": "Clara",
  "Trabalhadora": "Lívia"
};

const state = {
  nickname: "Mya",
  pronoun: "ela",
  socialClass: "Média",
  personality: "Observadora",
  reputation: 0,
  empathy: 0,
  clues: 0,
  choices: []
};

let currentScene = 0;

function safe(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}

function addStyles() {
  if (document.getElementById("main-story-styles")) return;
  const tag = document.createElement("style");
  tag.id = "main-story-styles";
  tag.textContent = style;
  document.head.appendChild(tag);
}

function cover(container) {
  container.innerHTML = `
    <div class="main-story">
      <button class="ms-back" data-ms="back">← Voltar</button>
      <section class="ms-cover">
        <div class="ms-symbol">✧　08:08　✧</div>
        <div class="ms-kicker">UMA HISTÓRIA INTERATIVA</div>
        <h1 class="ms-title">L'HEURE ZÉRO</h1>
        <div class="ms-subtitle">Nem todo convite é uma oportunidade.</div>
        <hr class="ms-rule">
        <p class="ms-description">
          O Instituto Valmont é conhecido por formar pessoas extraordinárias.
          Pelo menos é isso que dizem. Entre sobrenomes importantes, regras
          silenciosas e acontecimentos que ninguém comenta, existe algo que
          não aparece em nenhum dos folhetos da instituição.
        </p>
        <p class="ms-description">E algumas perguntas parecem ser perigosas demais.</p>
        <button class="ms-button" data-ms="create">COMEÇAR A HISTÓRIA</button>
      </section>
      <p class="ms-footer">ENTRELINHAS · UMA EXPERIÊNCIA DE MYA</p>
    </div>
  `;
}

function characterSetup(container) {
  container.innerHTML = `
    <div class="main-story">
      <button class="ms-back" data-ms="cover">← Voltar</button>
      <div class="eyebrow">ANTES DE ENTRAR EM VALMONT</div>
      <h1>Quem você vai ser?</h1>
      <p>Algumas portas se abrem de formas diferentes dependendo de quem está tentando entrar.</p>
      <form class="ms-panel" id="ms-character-form">
        <h2>Crie seu personagem</h2>
        <label class="ms-field">
          <span>APELIDO DO PERSONAGEM</span>
          <input name="nickname" maxlength="22" required placeholder="Ex.: ${namesByClass[state.socialClass]}">
          <small class="ms-hint">Pode usar uma sugestão ou inventar seu próprio apelido. É assim que as pessoas vão chamar seu personagem.</small>
        </label>
        <label class="ms-field">
          <span>GÊNERO / PRONOMES</span>
          <select name="pronoun">
            <option value="ela">Feminino — ela/dela</option>
            <option value="ele">Masculino — ele/dele</option>
            <option value="elu">Neutro — elu/delu</option>
            <option value="neutro">Prefiro não definir</option>
          </select>
        </label>
        <label class="ms-field">
          <span>CLASSE SOCIAL</span>
          <select name="socialClass">
            <option value="Alta">Alta renda</option>
            <option value="Média" selected>Classe média</option>
            <option value="Trabalhadora">Classe trabalhadora</option>
          </select>
          <small class="ms-hint">Isso influencia a maneira como algumas pessoas vão tratar você e as oportunidades que aparecem.</small>
        </label>
        <label class="ms-field">
          <span>PERSONALIDADE</span>
          <select name="personality">
            <option>Observadora</option>
            <option>Carismática</option>
            <option>Desconfiada</option>
            <option>Impulsiva</option>
          </select>
        </label>
        <button class="ms-button" type="submit">ENTRAR NO INSTITUTO →</button>
      </form>
      <p class="ms-footer">Suas escolhas começam antes mesmo da primeira página.</p>
    </div>
  `;

  const form = container.querySelector("#ms-character-form");
  const classSelect = form.querySelector('[name="socialClass"]');
  const nameInput = form.querySelector('[name="nickname"]');

  classSelect.addEventListener("change", () => {
    nameInput.placeholder = namesByClass[classSelect.value];
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    state.nickname = String(data.get("nickname")).trim() || namesByClass[data.get("socialClass")];
    state.pronoun = data.get("pronoun");
    state.socialClass = data.get("socialClass");
    state.personality = data.get("personality");
    currentScene = 0;
    renderScene(container);
  });
}

const scenes = [
  {
    title: "Capítulo 1 — O convite",
    paragraphs: () => [
      `O envelope chegou numa terça-feira, no meio da tarde. Não tinha selo, remetente ou qualquer coisa que explicasse como tinha ido parar ali. Só o nome de ${state.nickname}, escrito com uma letra fina e perfeitamente alinhada.`,
      `Dentro havia um convite para o Instituto Valmont. O papel era grosso, quase macio, e tinha um símbolo no canto: um círculo atravessado por uma linha. Embaixo, uma frase: “Algumas pessoas nascem para entrar. Outras precisam provar que merecem.”`,
      `Você leu aquilo duas vezes. Não sabia se era uma tentativa de parecer importante ou uma ameaça muito bem disfarçada.`,
      `Valmont era conhecido por receber filhos de famílias influentes, estudantes com resultados absurdos e pessoas que, por algum motivo, pareciam sempre estar no lugar certo. Conseguir uma vaga ali era tratado como uma conquista. Recusar uma, como loucura.`,
      `No dia da viagem, o carro deixou você diante de um portão alto, preto, com detalhes dourados. Do outro lado, o instituto parecia mais um hotel antigo do que uma escola. As janelas eram enormes. As paredes, claras demais. Até as árvores pareciam ter sido colocadas ali com uma distância calculada.`,
      `Uma mulher de uniforme escuro conferiu seu nome numa prancheta. Quando encontrou a linha, parou por um instante.`,
      `— ${safe(state.nickname)}. Finalmente.`,
      `Você não gostou muito da palavra “finalmente”.`
    ],
    question: "O que você faz antes de entrar?",
    choices: [
      { label: "Chega com confiança e atravessa o portão sem hesitar.", detail: "Você prefere não demonstrar insegurança.", effect: "reputation", value: 1, next: 1 },
      { label: "Observa o lugar e tenta entender como tudo funciona.", detail: "É melhor perceber os detalhes antes de agir.", effect: "clues", value: 1, next: 1 },
      { label: "Pergunta à funcionária por que ela disse “finalmente”.", detail: "Você não gosta de perguntas sem resposta.", effect: "empathy", value: 0, next: 1 }
    ]
  },
  {
    title: "Capítulo 1 — O salão de entrada",
    paragraphs: () => [
      `O interior era ainda mais impressionante. O chão de mármore refletia os lustres e as conversas se misturavam num barulho baixo, educado demais para ser espontâneo.`,
      `Havia estudantes por toda parte. Alguns riam perto da escadaria, outros comparavam relógios e bolsas como se estivessem falando de alguma coisa completamente normal. Você percebeu que quase ninguém olhava diretamente para ninguém. Primeiro observavam os sapatos, depois a roupa, depois o rosto.`,
      `— Você é novato?`,
      `A voz veio de uma garota encostada numa coluna. Ela tinha um broche prateado preso ao blazer e uma expressão que parecia estar sempre avaliando alguma coisa.`,
      `— Sou ${state.nickname}.`,
      `— Eu sei.`,
      `Ela falou tão naturalmente que você quase deixou passar.`,
      `— Como assim, sabe?`,
      `A garota sorriu, mas não respondeu. Antes que você insistisse, um rapaz passou por vocês e deixou cair uma pequena pasta. Algumas folhas se espalharam pelo chão. Ninguém pareceu disposto a ajudar.`,
      `A garota do broche olhou para você, esperando.`
    ],
    question: "Como você reage?",
    choices: [
      { label: "Ajuda o rapaz a recolher as folhas.", detail: "Você não vai fingir que não viu.", effect: "empathy", value: 1, next: 2 },
      { label: "Continua conversando com a garota do broche.", detail: "Talvez ela saiba alguma coisa importante.", effect: "clues", value: 1, next: 2 },
      { label: "Observa quem está olhando e quem está evitando olhar.", detail: "A reação das pessoas pode dizer mais que elas.", effect: "clues", value: 1, next: 2 }
    ]
  },
  {
    title: "Capítulo 1 — A primeira regra",
    paragraphs: () => [
      `O rapaz agradeceu pela ajuda, mas parecia mais preocupado com as folhas do que com a própria pasta. Uma delas tinha um cabeçalho que você não conseguiu ler inteiro. Só viu o símbolo: um círculo atravessado por uma linha.`,
      `O mesmo do convite.`,
      `Quando tentou olhar de novo, ele já tinha guardado tudo.`,
      `— Não fica encarando — disse a garota do broche. — Aqui as pessoas percebem.`,
      `— Percebem o quê?`,
      `— Tudo.`,
      `Ela se apresentou como Celeste. Não ofereceu sobrenome. Também não perguntou o seu, o que era estranho num lugar onde parecia que todo mundo sabia de tudo.`,
      `Um funcionário apareceu no alto da escadaria e pediu que os novos alunos se aproximassem. Antes de começar o discurso, olhou para o relógio de parede.`,
      `08:08.`,
      `O ponteiro dos segundos continuou andando, mas o horário não mudou. Você piscou. Olhou de novo. Ainda estava parado.`,
      `Ninguém pareceu notar. Ou talvez todo mundo tivesse decidido não notar.`,
      `Celeste percebeu seu olhar. Pela primeira vez, o sorriso dela desapareceu.`,
      `— Não comenta isso — ela sussurrou.`
    ],
    question: "Você decide...",
    choices: [
      { label: "Perguntar a Celeste o que há de errado com o relógio.", detail: "Você quer uma explicação, mesmo que ela não goste.", effect: "clues", value: 1, next: 3 },
      { label: "Fingir que não viu e guardar essa informação.", detail: "Talvez seja melhor não chamar atenção ainda.", effect: "reputation", value: 1, next: 3 },
      { label: "Olhar ao redor para descobrir se alguém mais percebeu.", detail: "Você quer saber se está sozinho nessa.", effect: "empathy", value: 1, next: 3 }
    ]
  },
  {
    title: "Capítulo 1 — O que ficou para trás",
    paragraphs: () => [
      `O discurso começou. Falaram sobre excelência, tradição, oportunidades e responsabilidade. Palavras bonitas, ditas por pessoas que pareciam nunca ter precisado pedir licença para entrar em lugar nenhum.`,
      `Você tentou prestar atenção, mas havia alguma coisa errada com o salão. No fundo, perto de uma porta estreita, uma placa pequena dizia “Arquivo”. A porta estava trancada. Mesmo assim, havia luz passando por baixo dela.`,
      `Quando o funcionário terminou, todos começaram a se dispersar. Celeste foi chamada por alguém e desapareceu no meio dos estudantes.`,
      `Você ficou alguns segundos olhando para o relógio. Agora marcava 08:09.`,
      `No chão, bem perto do seu sapato, havia um pedaço de papel dobrado. Ninguém parecia ter visto.`,
      `Você abriu só o suficiente para ler a frase escrita à mão:`,
      `“Se perguntarem sobre a primeira turma, você nunca esteve aqui.”`,
      `No verso, o símbolo do convite. E, abaixo dele, quatro números escritos com tinta azul: 08:08.`,
      `Alguém chamou seu nome atrás de você.`,
      `Quando se virou, não havia ninguém.`,
      `Só uma porta entreaberta. A mesma que levava ao Arquivo.`,
      `E, pela primeira vez desde que recebeu o convite, você teve certeza de uma coisa: talvez Valmont não tivesse escolhido você por acaso.`
    ],
    question: "O que você faz com o bilhete?",
    choices: [
      { label: "Guarda o bilhete sem contar a ninguém.", detail: "Algumas informações são mais seguras quando ficam com você.", effect: "clues", value: 1, next: 4 },
      { label: "Procura Celeste para mostrar o que encontrou.", detail: "Ela parece saber mais do que está dizendo.", effect: "empathy", value: 1, next: 4 },
      { label: "Vai até a porta do Arquivo antes que alguém perceba.", detail: "Você não veio até aqui para ignorar uma pista.", effect: "reputation", value: 0, next: 4 }
    ]
  }
];

function renderScene(container) {
  const scene = scenes[currentScene];
  const paragraphs = scene.paragraphs().map(p => `<p>${p}</p>`).join("");

  container.innerHTML = `
    <div class="main-story">
      <div class="ms-story">
        <div class="ms-progress">L'HEURE ZÉRO　·　CAPÍTULO 1　·　CENA ${currentScene + 1}/4</div>
        <div class="eyebrow">INSTITUTO VALMONT</div>
        <h1 class="ms-chapter-title">${scene.title}</h1>
        <div class="ms-prose">${paragraphs}</div>
        <div class="ms-choice-title">${scene.question}</div>
        ${scene.choices.map((choice, index) => `
          <button class="ms-choice" data-ms-choice="${index}">
            ${choice.label}
            <small>${choice.detail}</small>
          </button>
        `).join("")}
        <p class="ms-footer">L'HEURE ZÉRO · 08:08</p>
      </div>
    </div>
  `;

  container.querySelectorAll("[data-ms-choice]").forEach(button => {
    button.addEventListener("click", () => {
      const choice = scene.choices[Number(button.dataset.msChoice)];
      if (choice.effect) state[choice.effect] += choice.value;
      state.choices.push(choice.label);
      currentScene = choice.next;

      if (currentScene >= scenes.length) {
        renderEnding(container);
      } else {
        renderScene(container);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });
}

function renderEnding(container) {
  const name = safe(state.nickname);
  const detail = state.clues >= 2
    ? "Você percebeu detalhes que a maioria parece ignorar. Talvez isso seja uma vantagem. Talvez seja exatamente o que alguém estava esperando."
    : state.empathy >= 2
      ? "Você prestou atenção nas pessoas, não apenas no lugar. Em Valmont, isso pode aproximar você de alguém — ou colocar você no caminho errado."
      : "Você aprendeu a não demonstrar tudo o que pensa. Em Valmont, ninguém parece fazer nada sem um motivo.";

  container.innerHTML = `
    <div class="main-story">
      <div class="ms-story">
        <div class="ms-progress">L'HEURE ZÉRO　·　FIM DO CAPÍTULO 1</div>
        <div class="eyebrow">O PRIMEIRO DIA AINDA NÃO TERMINOU</div>
        <h1 class="ms-chapter-title">Você está em Valmont, ${name}.</h1>
        <div class="ms-prose">
          <p>O bilhete continua no seu bolso. O relógio voltou a funcionar. E ninguém, absolutamente ninguém, comentou o que aconteceu.</p>
          <p>${detail}</p>
          <p>Antes de sair do salão, você olha uma última vez para o relógio.</p>
          <p>08:08.</p>
          <p>Dessa vez, há uma pequena marca no vidro. Um círculo atravessado por uma linha.</p>
        </div>
        <div class="ms-end-note">
          Algumas respostas foram encontradas. Outras perguntas acabaram de aparecer.
          O que você escolheu neste capítulo será levado em conta nos próximos.
        </div>
        <button class="ms-button" data-ms="restart">RECOMEÇAR CAPÍTULO</button>
        <p class="ms-footer">CAPÍTULO 1 · CONTINUA</p>
      </div>
    </div>
  `;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function openMainStory(container) {
  addStyles();
  cover(container);

  container.addEventListener("click", event => {
    const button = event.target.closest("[data-ms]");
    if (!button) return;

    const action = button.dataset.ms;

    if (action === "back") {
      window.dispatchEvent(new CustomEvent("entrelinhas-home"));
    }
    if (action === "create") characterSetup(container);
    if (action === "cover") cover(container);
    if (action === "restart") {
      state.reputation = 0;
      state.empathy = 0;
      state.clues = 0;
      state.choices = [];
      currentScene = 0;
      characterSetup(container);
    }
  });
}
