import { useState, useEffect } from "react";
import "./App.css";

function Counter({ clickedPokemonArray, bestScore }) {
  return (
    <div className="counter">
      <h2>Best Score:{bestScore}</h2>
      <h2>Current Score:{clickedPokemonArray.length}</h2>
    </div>
  );
}

function App() {
  const [pokemonData, setPokemonData] = useState([]);

  useEffect(() => {
    async function fetchPokemon() {
      const url = "https://pokeapi.co/api/v2/pokemon/?limit=27";
      const options = { method: "GET" };

      try {
        const response = await fetch(url, options);
        const data = await response.json();

        const pokemon = await Promise.all(
          data.results.map(async (pokemon) => {
            const response = await fetch(pokemon.url);
            return response.json();
          }),
        );

        const ninePokemon = pokemon.filter((poke) => (poke.id - 1) % 3 === 0);
        setPokemonData(ninePokemon);
        console.log(ninePokemon);
      } catch (error) {
        console.error(error);
      }
    }
    fetchPokemon();
  }, []);

  function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
  }

  const [clickedPokemon, setClickedPokemon] = useState([]);
  const [bestScore, setBestScore] = useState(0);

  function clickHandler(e) {
    const pokemonId = e.currentTarget.id;
    setClickedPokemon((prev) => {
      if (clickedPokemon.includes(pokemonId)) {
        return [];
      }
      const updated = [...prev, pokemonId];
      setBestScore((best) => Math.max(best, updated.length));

      return updated;
    });

    setPokemonData((prev) => shuffleArray(prev));
  }

  const cards = pokemonData.map((poke) => {
    return (
      <button
        key={poke.id}
        id={poke.id}
        className="card"
        onClick={(e) => clickHandler(e)}
      >
        <img
          src={poke.sprites.other.dream_world.front_default}
          alt={poke.name}
        />
      </button>
    );
  });

  return (
    <>
      <h1>Memory Card</h1>
      <Counter
        clickedPokemonArray={clickedPokemon}
        bestScore={bestScore}
      ></Counter>
      <main>{cards}</main>
    </>
  );
}

export default App;
