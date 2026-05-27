import React from "react";

const MovieList = ({
  movies,
  favouriteComponent: FavouriteComponent,
  handleFavouritesClick,
}) => (
  <>
    {movies.map((movie, index) => (
      <div
        key={index}
        className="image-container d-flex justify-content-start m-3"
      >
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/180x270?text=No+Image"
          }
          alt={movie.Title || "Movie Poster"}
        />
        <div
          onClick={() => handleFavouritesClick(movie)}
          className="overlay d-flex align-items-center justify-content-center"
          role="button"
          aria-label="Favourite"
        >
          <FavouriteComponent />
        </div>
      </div>
    ))}
  </>
);

export default MovieList;
