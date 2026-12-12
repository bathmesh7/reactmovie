import Search from "./Search";
import Movie from "./Movie";

import { useState, useEffect } from "react";

function MovieList() {
  let [input, setinput] = useState("Singam");
  let [data, setdata] = useState([]);
  let [state, setState] = useState(false);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?s=${input}&apikey=6d5c21ea`)
      .then((response) => response.json())

      .then((data) => {
        console.log(data);

        if (data.Response === "True") {
          setState(true);
          setdata(data.Search);
        } else {
          setState(false);
          setdata([]);
        }
      })

      .catch((error) => console.log(error));
  }, [input]);

  return (
    <>
      <Search
        getinput={(input) => {
          setinput(input);
        }}
      />

      {state &&
        data.map((movie) => (
          <Movie
            key={movie.imdbID}
            poster={movie.Poster}
            title={movie.Title}
            year={movie.Year}
          />
        ))}

      {!state && <h3>No movies found</h3>}
    </>
  );
}

export default MovieList;
