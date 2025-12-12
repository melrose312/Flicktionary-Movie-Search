// PULLING ELEMENTS FROM HTML
const moviesWrapper = document.querySelector(".movies");
const searchTermLabel = document.querySelector(".searchTermLabel");
const searchInput = document.getElementById("searchInput");


// HANDLES SEARCH ON ENTER KEY PRESS
function handleKeyPress(event) {
  if (event.key === 'Enter') {
    triggerSearch(event.target.value);
  }
}


// HANDLES SEARCH BUTTON CLICK
function handleSearchClick() {
  triggerSearch(searchInput.value);
}


// PERFORMS THE SEARCH
function triggerSearch(searchTerm) {
  renderMovies(searchTerm);
  searchTermLabel.innerHTML = searchTerm;
}


// GLOBAL MOVIES VARIABLE
let currentMovies = [];


// RENDERING MOVIES && CALLING API
async function renderMovies(searchTerm) {
  const response = await fetch(
    `https://www.omdbapi.com/?s=${searchTerm}&apikey=4c277607&`
  );
  const data = await response.json();
  currentMovies = data.Search;
  console.log(currentMovies);
  displayMovies(currentMovies);
}


// DISPLAYS MOVIES ON WEBPAGE & HANDLES ERRORS
function displayMovies(movieList) {
  if (!movieList || movieList.length === 0) {
    moviesWrapper.innerHTML = `<p class="no-results">No movies found. Try a different search term.</p>`;
    return;
  }
  moviesWrapper.innerHTML = movieList
    .slice(0, 6)
    .map((movie) => {
      return `
        <div class="movie__card">  
      <img class="movie__img" src=${movie.Poster} alt="movie poster">
      <div class="movie__title">${movie.Title}</div>
      <div class="movie__year">${movie.Year}</div>
      <button>More Info</button>
      </div>`;
    })
    .join("");
}


// SORTING LOGIC
function sortChange(event) {
const sortOption = event.target.value;

let sortedMovies = [...currentMovies]

if (sortOption === 'newest') {
    sortedMovies.sort((a, b) => b.Year - a.Year)
} else if (sortOption === 'oldest') {
    sortedMovies.sort((a, b) => a.Year - b.Year)
}

displayMovies(sortedMovies);
}
