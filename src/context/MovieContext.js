import { createContext, useState, useCallback } from 'react';

export const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState([]);

  const addMovie = useCallback((movieData) => {
    const newMovie = {
      id: Date.now(),
      ...movieData,
      isFavorite: false
    };
    setMovies((prevMovies) => [...prevMovies, newMovie]);
    return newMovie;
  }, []);

  const updateMovie = useCallback((id, updatedData) => {
    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === id ? { ...movie, ...updatedData } : movie
      )
    );
  }, []);

  const deleteMovie = useCallback((id) => {
    setMovies((prevMovies) => prevMovies.filter((movie) => movie.id !== id));
  }, []);

  const getMovieById = useCallback((id) => {
    return movies.find((movie) => movie.id === id);
  }, [movies]);

  const toggleFavorite = useCallback((id) => {
    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === id ? { ...movie, isFavorite: !movie.isFavorite } : movie
      )
    );
  }, []);

  const getMoviesByStatus = useCallback((status) => {
    if (status === 'all') return movies;
    return movies.filter((movie) => movie.status === status);
  }, [movies]);

  const getFavorites = useCallback(() => {
    return movies.filter((movie) => movie.isFavorite);
  }, [movies]);

  const value = {
    movies,
    addMovie,
    updateMovie,
    deleteMovie,
    getMovieById,
    toggleFavorite,
    getMoviesByStatus,
    getFavorites,
  };

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  );
}
