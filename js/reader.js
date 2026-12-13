
export function renderStoryDetails(story) {
  return `
    <section class="story-details">
      <div class="eyebrow">${story.genre}</div>
      <h1>${story.title}</h1>
      <p>Autoria: ${story.author}</p>
      <p>${story.synopsis}</p>

      <h2>Capítulos</h2>

      ${
        story.chapters.length
          ? story.chapters.map((chapter, index) => `
              <article class="chapter-content">
                <h3>${chapter.title}</h3>
                ${chapter.content.split("\n\n").map(paragraph =>
                  `<p>${paragraph}</p>`
                ).join("")}
              </article>
            `).join("")
          : "<p>Esta história ainda não possui capítulos disponíveis.</p>"
      }
    </section>
  `;
}
