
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
              <button class="chapter-item" data-chapter="${index}">
                ${chapter.title}
              </button>
            `).join("")
          : "<p>Esta história ainda não possui capítulos disponíveis.</p>"
      }
    </section>
  `;
}
