import { useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Layout from '../layout/Layout';
import SearchBar from '../core/SearchBar';
import Card from '../core/Card';
import { MovieContext } from '../../context/MovieContext';
import './Home.css';

export default function Watching() {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;
  const { movies, toggleFavorite, updateMovie } = useContext(MovieContext);

  const makePill = (label, to) => (
    <button
      className={`filter-pill${path === to ? ' active' : ''}`}
      onClick={() => navigate(to)}
    >
      {label}
    </button>
  );

  const watchingMovies = movies.filter(movie => movie.status === 'Watching');

  return (
    <Layout>
      <div className="home-page">
        <div className="page-header">
          <h1>Watching</h1>
        </div>

        <div className="search-section">
          <SearchBar />
        </div>

        <div className="filter-section">
          <div className="filter-pills">
            {makePill('All', '/')}
            {makePill('To Watch', '/to-watch')}
            {makePill('Watching', '/watching')}
            {makePill('Watched', '/watched')}
          </div>
        </div>

        <div className="grid-3">
          {watchingMovies.map((movie) => (
            <Card
              key={movie.id}
              poster={movie.poster}
              title={movie.title}
              duration={movie.duration || 'N/A'}
              director={movie.director}
              date={movie.year}
              genres={movie.genres}
              value={movie.status}
              initialFavorite={movie.isFavorite}
              onFavoriteChange={() => toggleFavorite(movie.id)}
              onStatusChange={newStatus => updateMovie(movie.id, { status: newStatus })}
              onCardClick={() => navigate(`/detail/${movie.id}`)}
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}
