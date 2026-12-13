
import { stories } from "./stories.js";

export function getGenres() {
  return [...new Set(stories.map(story => story.genre))]
    .sort((a, b) => a.localeCompare(b, "pt-BR"));
}

export function searchStories(term = "", genre = "todos") {
  const query = term.trim().toLowerCase();

  return stories.filter(story => {
    const matchesText =
      story.title.toLowerCase().includes(query) ||
      story.author.toLowerCase().includes(query);

    const matchesGenre =
      genre === "todos" || story.genre === genre;

    return matchesText && matchesGenre;
  });
}
