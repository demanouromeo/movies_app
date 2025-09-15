// nnimport React from "react";
import Search from "./components/search";
import React, { useEffect, useState } from "react";
import Spinner from "./components/spinner";
import MovieCard from "./components/movie_card";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const App = () => {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const fetchMovies = async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const response = await fetch(
        `${API_BASE_URL}/discover/movie?sort_by=popularity.desc&include_adult=true&include_video=false`,
        API_OPTIONS
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.Response === "False") {
        setErrorMessage(data.Error || "Failed to fetch movies.");
        setMovieList([]);
        return;
      }
      console.log(data);
      setMovieList(data.results || []);
      //throw new Error('Simulated fetch error');
    } catch (error) {
      console.error("Error fetching movies:", error);
      //OR console.error(`Error fetching movies: ${error}`);
      setErrorMessage("Failed to fetch movies. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchMovies();
  }, []);
  return (
    <main>
      <div className="mx-auto mt-10 px-20 text-gray-300">
        <img
          src="cover.png"
          alt="header"
          className="h-full sm:h-50 mx-auto mb-2"
        />
        <h1 class="text-4xl font-bold   text-center">
          Find{" "}
          <span class="bg-gradient-to-r from-purple-800 via-pink-500 to-yellow-200 text-transparent bg-clip-text font-extrabold ">
            Movies
          </span>{" "}
          You"ll Love without Hassle
        </h1>

        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        {searchTerm && (
          <h1 class="text-2xl font-bold  mt-2 text-center">
            Results for "<span class="text-purple-500">{searchTerm}</span>"
          </h1>
        )}

        <div>
          <h1 class="text-3xl font-bold  mt-5 p-4">
            <span class="text-purple-300">All movies</span>
          </h1>
          <div className="flex flex-wrap">
            {isLoading ? (
              <Spinner/>
            ) : errorMessage ? (
              <p className="text-red-500">{errorMessage}</p>
            ) : movieList.length > 0 ? (
              movieList
                .filter((movie) =>
                  movie.title
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase().trim())
                )
                .map((movie) => (
                  <MovieCard movie={movie}/>
                ))
            ) : (
              <p>No movies found.</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default App;
