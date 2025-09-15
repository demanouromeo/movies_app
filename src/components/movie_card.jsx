import React from "react";

const MovieCard = ({ movie }) => {
  return (<div
                    key={movie.id}
                    className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-4"
                  >
                    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                      <img
                        src={
                          movie.poster_path
                            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                            : "https://via.placeholder.com/500x750?text=No+Image"
                        }
                        alt={movie.title}
                        className="w-full h-60 object-cover"
                      />
                      <div className="p-4 sm:h-30 md:h-40 lg:h-40">
                        <h2 className="text-lg font-semibold mb-2 text-gray-800">
                          {movie.title.length>35? (movie.title.slice(0, 35)+"..."): movie.title}
                        </h2>
                        <p className="text-gray-600 text-sm mb-1">
                          Release Date: <span className="text-gray-500 font-bold">{movie.release_date || "N/A"}</span>
                        </p>
                        <p className="text-gray-600 text-sm mb-1">
                          Rating: {movie.vote_average || "N/A"} / 10
                        </p>
                        <p className="text-gray-700 text-sm">
                          {movie.overview.length > 100
                            ? movie.overview.slice(0, 60) + "..."
                            : movie.release_date}
                        </p>
                      </div>
                    </div>
                  </div>);
};

export default MovieCard;
