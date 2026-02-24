const API_URL = "http://backend:5000/movies";

fetch(API_URL)
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("movies");

    data.forEach(movie => {
      const div = document.createElement("div");
      div.className = "movie";
      div.innerHTML = `<h3>${movie.title}</h3><p>Year: ${movie.year}</p>`;
      container.appendChild(div);
    });
  })
  .catch(err => {
    console.error("Error fetching movies:", err);
  });