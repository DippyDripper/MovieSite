import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import MovieList from "./components/MovieList";
import MovieListHeading from "./components/MovieListHeading";
import SearchBox from "./components/SearchBox";
import AddFavourites from "./components/AddFavourites";
import RemoveFavourites from "./components/RemoveFavourites";

const App = () => {
  const [movies, setMovies] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [searchValue, setSearchValue] = useState("");

  const getMovieRequest = async (searchTerm) => {
    const url = `https://www.omdbapi.com/?s=${searchTerm}&apikey=9e8b257a`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.Search) setMovies(data.Search);
  };
  useEffect(() => {
    getMovieRequest("Avenger");
  }, []);
  useEffect(() => {
    if (searchValue) getMovieRequest(searchValue);
  }, [searchValue]);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("react-movie-app-favourites")
    );
    if (saved) setFavourites(saved);
  }, []);

  const saveToLocalStorage = (items) => {
    localStorage.setItem("react-movie-app-favourites", JSON.stringify(items));
  };

  const addFavouriteMovie = (movie) => {
    const updated = [...favourites, movie];
    setFavourites(updated);
    saveToLocalStorage(updated);
  };

  const removeFavouriteMovie = (movie) => {
    const updated = favourites.filter((fav) => fav.imdbID !== movie.imdbID);
    setFavourites(updated);
    saveToLocalStorage(updated);
  };

  return (
    <div className="container-fluid movie-app">
      <div className="row d-flex align-items-center mt-4 mb-4">
        <MovieListHeading heading="Nepflix Movies" />
        <SearchBox value={searchValue} setSearchValue={setSearchValue} />
      </div>

      <div className="scroll-row">
        <MovieList
          movies={movies}
          handleFavouritesClick={addFavouriteMovie}
          favouriteComponent={AddFavourites}
        />
      </div>

      <div className="row d-flex align-items-center mt-4 mb-4">
        <MovieListHeading heading="Favourites" />
      </div>

      <div className="scroll-row">
        <MovieList
          movies={favourites}
          handleFavouritesClick={removeFavouriteMovie}
          favouriteComponent={RemoveFavourites}
        />
      </div>
    </div>
  );
};

export default App;
