document.addEventListener("DOMContentLoaded", function () {

  const searchInput = document.getElementById("reflection-search");
  const resultsContainer = document.getElementById("reflection-search-results");
  const indexElement = document.getElementById("reflection-search-index");

  if (!searchInput || !resultsContainer || !indexElement) {
    return;
  }

  let articles = [];

  try {
    articles = JSON.parse(indexElement.textContent);
  } catch (error) {
    console.error("Unable to load reflection search index:", error);
    return;
  }

  function normalise(text) {
    return String(text || "")
      .normalize("NFC")
      .toLocaleLowerCase()
      .trim();
  }

  function displayResults(matches) {

    resultsContainer.replaceChildren();

    if (matches.length === 0) {
      const message = document.createElement("p");
      message.textContent = "No matching reflections found.";
      resultsContainer.appendChild(message);
      return;
    }

    matches.slice(0, 10).forEach(function (article) {

      const item = document.createElement("div");
      item.className = "reflection-search-result";

      const title = document.createElement("a");
      title.href = article.url;
      title.textContent = article.title;

      const description = document.createElement("p");
      description.textContent = article.description;

      const meta = document.createElement("small");
      meta.textContent =
        article.date + " | " +
        article.category + " | " +
        article.language;

      item.appendChild(title);
      item.appendChild(description);
      item.appendChild(meta);

      resultsContainer.appendChild(item);

    });
  }

  searchInput.addEventListener("input", function () {

    const query = normalise(searchInput.value);

    if (!query) {
      resultsContainer.replaceChildren();
      return;
    }

    const matches = articles.filter(function (article) {

      const searchableText = normalise([
        article.title,
        article.description,
        article.category,
        article.language,
        article.keywords,
        article.content
      ].join(" "));

      return searchableText.includes(query);

    });

    displayResults(matches);

  });

});
