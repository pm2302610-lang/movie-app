
const movies = [
  { title: "Dune", rating: 8.0, year: 2021 },
  { title: "Cats", rating: 2.8, year: 2019 },
  { title: "Oppenheimer", rating: 8.3, year: 2023 },
  { title: "Interstellar", rating: 8.7, year: 2014 },
  { title: "Barbie", rating: 6.8, year: 2023 },
];

function getTopMovies(movies) {
  return movies
    .filter(movie => movie.rating >= 8)
    .sort((a, b) => b.rating - a.rating)
    .map(movie => `${movie.title} (${movie.year})`)
}

console.log(getTopMovies(movies))



const button = document.querySelector("#show-btn");
const clearButton = document.querySelector("#clear-btn")
const list = document.querySelector("#movie-list");
const searchBox = document.querySelector("#search");


clearButton.addEventListener("click", () => {
  list.innerHTML = "";
  searchBox.value= "";
})

button.addEventListener("click", () => {
  renderMovies(getTopMovies(movies));
});


function renderMovies(items) {
  list.innerHTML = "";

  if (items.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No movie found";
    list.appendChild(li);
    return;
  }

  items.forEach(item => {
    const li = document.createElement("li");

    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;
      li.appendChild(img);
    }

    const title = document.createElement("span");
    title.textContent = item.name || item;
    li.appendChild(title);

    list.appendChild(li);
  });
}

searchBox.addEventListener("input", async () => {
  const text = searchBox.value;

  if (text === "") {
    list.innerHTML = "";
    return;
  }

  renderMovies(["Loading..."]);

  try {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(text)}`);

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();

    if (text !== searchBox.value) return;
    const shows = data.map(item => ({
      name: item.show.name,
      image: item.show.image?.medium
    }));
    renderMovies(shows);
  } catch (error) {
    if (text !== searchBox.value) return;

    console.log(error);
    renderMovies(["Something went wrong. Please try again."]);
  }
});
