export function nextIndex(previous, length, random = Math.random) {
  if (length <= 1) return 0;
  return (
    (previous +
      1 +
      Math.floor(Math.min(0.999999, Math.max(0, random())) * (length - 1))) %
    length
  );
}
export function makeStarter(data, indices) {
  const character = data.characters[indices[0]],
    setting = data.settings[indices[1]],
    surprise = data.surprises[indices[2]];
  return `One day, ${character} ended up ${setting}. Just then, ${surprise}. What happens next?`;
}
export function filterBooks(books, age, moment, query) {
  const ranges = { little: [3, 5], growing: [6, 7], chapters: [8, 9] };
  return books.filter((book) => {
    const range = ranges[age];
    return (
      (!range || (book.ageMin <= range[1] && book.ageMax >= range[0])) &&
      (moment === "all" || book.moment === moment) &&
      `${book.title} ${book.tagline} ${book.character}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
    );
  });
}
