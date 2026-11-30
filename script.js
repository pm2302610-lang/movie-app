
  const movies = [
    { title: "Dune", rating: 8.0, year: 2021 },
    { title: "Cats", rating: 2.8, year: 2019 },
    { title: "Oppenheimer", rating: 8.3, year: 2023 },
    { title: "Interstellar", rating: 8.7, year: 2014 },
    { title: "Barbie", rating: 6.8, year: 2023 },
  ];

  function getTopMovies(movies){
    return movies
    .filter( movie => movie.rating >= 8 )
    .sort( (a,b) => b.rating - a.rating)
    .map( movie => `${ movie.title } (${ movie.year })`)
  }

  console.log(getTopMovies(movies))



  const button = document.querySelector("#show-btn");
  const clearButton = document.querySelector("#clear-btn")

  const list = document.querySelector("#movie-list");


  clearButton.addEventListener("click", () => {
    list.innerHTML =""
  })

button.addEventListener("click", () => {
  renderMovies(getTopMovies(movies));
});

const searchBox = document.querySelector("#search");

searchBox.addEventListener("input", () => {
  const text = searchBox.value = "" .toLowerCase();

  const matches = movies.filter(movie =>
    movie.title.toLowerCase().includes(text)
  );

  const titles = matches.map( movie => movie.title);
  renderMovies(titles);
});

  function renderMovies(items){
    list.innerHTML = "";

    if(items.length === 0){
      const li = document.createElement("li")
      li.textContent = "no movie found"
      list.appendChild(li)
      return
    }

    items.forEach( title => {
      const li = document.createElement("li");
      li.textContent = title
      list.appendChild(li)
    })

  }
