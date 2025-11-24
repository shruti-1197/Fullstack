let pokemonListDiv = document.getElementById("pokemonList");
let searchBox = document.getElementById("searchBox");

let allPokemons = [];

async function loadPokemons() {
    // Step 1: Fetch 200 Pokémon
    let response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=200");
    let data = await response.json();

    let results = data.results;  // {name, url}

    // Step 2: Get image from each Pokémon’s URL
    for (let item of results) {
        let res = await fetch(item.url);
        let pData = await res.json();

        allPokemons.push({
            name: pData.name,
            image: pData.sprites.front_default
        });
    }

    showPokemons(allPokemons);
}

// Function to display Pokémon
function showPokemons(arr) {
    pokemonListDiv.innerHTML = "";

    arr.forEach(p => {
        let card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${p.image}" alt="">
            <h4>${p.name}</h4>
        `;

        pokemonListDiv.appendChild(card);
    });
}

// Search function
searchBox.addEventListener("input", () => {
    let text = searchBox.value.toLowerCase();

    let filtered = allPokemons.filter(p =>
        p.name.toLowerCase().includes(text)
    );

    showPokemons(filtered);
});

// Load
loadPokemons();
