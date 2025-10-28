let movies = [];

document.addEventListener('DOMContentLoaded', async () => {
 const response = await fetch('https://japceibal.github.io/japflix_api/movies-data.json');
 movies = await response.json();
 console.log("Películas cargadas;", movies.length);
});


// Función para filtrar las películas 

document.getElementById('btnBuscar').addEventListener('click', () => {
  
    const search = document.getElementById('inputBuscar').value.toLowerCase().trim();

    if (!search) return;

    const resultados = movies.filter(movie =>
    movie.title.toLowerCase().includes(search) ||
    movie.genres.map(g => g.name).join(', ').toLowerCase().includes(search) ||
    (movie.tagline && movie.tagline.toLowerCase().includes(search)) ||
    (movie.overview && movie.overview.toLowerCase().includes(search))
);


    mostrarResultados(resultados);
    
});

//función para mostrar los resultados en la pag

function mostrarResultados(resultados){
    const resultadosDiv = document.getElementById("lista");
    resultadosDiv.innerHTML = "";

    resultados.forEach(movie =>{
        const movieLi = document.createElement("li");
        movieLi.classList.add("list-group-item", "bg-dark", "text-light");

        movieLi.innerHTML = `
        <h5>${movie.title}</h5>
        <p class="mb-1">${movie.tagline || ""}</p>
        <p>${"★".repeat(Math.round(movie.vote_average / 2))}</p>`;

        movieLi.addEventListener("click", () => mostrarDetalles(movie));
        resultadosDiv.appendChild(movieLi);
    });
}

function mostrarDetalles (movie){
    const prev = document.getElementById("detailsMovie");
    if (prev) prev.remove();

    const details = document.createElement("div");
    details.id = "detailsMovie";
    details.classList.add("card", "bg-dark", "text-light", "mt-3");

details.innerHTML = `
<h4>${movie.title}</h4>

<p>${movie.overview || ""}</p>

<p><strong>Géneros:</strong> ${movie.genres.map(g => g.name).join(', ')}</p>

<div class="dropdown mt-2">
      <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
        Más información
      </button>
      <ul class="dropdown-menu">
        <li><span class="dropdown-item">Año: ${movie.release_date.split("-")[0]}</span></li>
        <li><span class="dropdown-item">Duración: ${movie.runtime} min</span></li>
        <li><span class="dropdown-item">Presupuesto: $${movie.budget.toLocaleString()}</span></li>
        <li><span class="dropdown-item">Ganancias: $${movie.revenue.toLocaleString()}</span></li>
      </ul>
    </div>
  `;

 const lista = document.getElementById("lista");
 lista.parentNode.insertBefore(details, lista);
}