document.addEventListener("DOMContentLoaded", function () {

  const resultsContainer =
    document.getElementById("reflection-archive-results");

  const indexElement =
    document.getElementById("reflection-archive-index");

  const heading =
    document.getElementById("archive-heading");

  const description =
    document.getElementById("archive-description");

  if (!resultsContainer || !indexElement) {
    return;
  }

  let articles = [];

  try {
    articles = JSON.parse(indexElement.textContent);
  } catch (error) {
    resultsContainer.textContent =
      "Unable to load archived reflections.";
    console.error(error);
    return;
  }

  // Read the selected year and month from the URL
  const params = new URLSearchParams(window.location.search);

  const selectedYear = params.get("year");
  const selectedMonth = params.get("month");

  const monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
  ];

  const monthNumber = Number(selectedMonth);

  if (
    !selectedYear ||
    !/^\d{4}$/.test(selectedYear) ||
    !/^\d{2}$/.test(selectedMonth || "") ||
    monthNumber < 1 ||
    monthNumber > 12
  ) {
    resultsContainer.textContent =
      "Please select a year and month from the Reflections archive.";
    return;
  }

  const monthName = monthNames[monthNumber - 1];

  heading.textContent =
    "Reflections – " + monthName + " " + selectedYear;

  // Filter articles for the selected month
  const matchingArticles = articles.filter(function (article) {
    return article.year === selectedYear &&
           article.month === selectedMonth;
  });

  description.textContent =
    matchingArticles.length +
    " reflection(s) published in " +
    monthName + " " + selectedYear + ".";

  resultsContainer.replaceChildren();

  if (matchingArticles.length === 0) {
    const message = document.createElement("p");
    message.textContent =
      "No reflections have been published during this month.";
    resultsContainer.appendChild(message);
    return;
  }

  // Display matching articles
  matchingArticles.forEach(function (article) {

    const item = document.createElement("article");
    item.className = "archive-article-item";

    const title = document.createElement("h2");
    const link = document.createElement("a");

    link.href = article.url;
    link.textContent = article.title;

    title.appendChild(link);

    const summary = document.createElement("p");
    summary.textContent = article.description || "";

    const meta = document.createElement("div");
    meta.className = "archive-article-meta";

    const language =
      article.language === "Tamil" ? "தமிழ்" : "English";

    meta.textContent =
      article.date + " | " +
      article.category + " | " +
      language;

    item.appendChild(title);
    item.appendChild(summary);
    item.appendChild(meta);

    resultsContainer.appendChild(item);

  });

});
