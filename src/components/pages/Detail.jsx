import { useContext, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../layout/Layout';
import Button from '../core/Button';
import Status from '../core/Status';
import { ReactComponent as HeartIcon } from '../icons/Heart.svg';
import { ReactComponent as DisabledHeartIcon } from '../icons/DisabledHeart.svg';
import { ReactComponent as StarIcon } from '../icons/star.svg';
import { ReactComponent as DisabledStarIcon } from '../icons/disabledStar.svg';
import { MovieContext } from '../../context/MovieContext';
import DeleteWindow from '../core/DeleteWindow';
import '../core/DeleteWindow.css';
import './Detail.css';

export default function Detail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getMovieById, toggleFavorite, deleteMovie, updateMovie } = useContext(MovieContext);
  const [showDelete, setShowDelete] = useState(false);
  const movie = getMovieById(parseInt(id));

  if (!movie) {
    return (
      <Layout>
        <div className="detail-page">
          <p>Movie not found</p>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </Layout>
    );
  }

  const handleDelete = () => {
    setShowDelete(true);
  };
  const handleDeleteConfirm = () => {
    deleteMovie(movie.id);
    setShowDelete(false);
    navigate('/');
  };
  const handleDeleteCancel = () => setShowDelete(false);

  return (
    <Layout>
      <div className="detail-page">

        <div className="detail-container">
          <div className="poster-section">
            {movie.poster ? (
              <img src={movie.poster} alt={movie.title} className="poster-image" />
            ) : (
              <div className="poster-placeholder">No Image</div>
            )}
          </div>

          <div className="details-section">
            <h1 className="title">{movie.title}</h1>

            <div className="info-row">
              <label>Director:</label>
              <p>{movie.director || 'N/A'}</p>
            </div>

            <div className="info-row">
              <label>Year:</label>
              <p>{movie.year || 'N/A'}</p>
            </div>

            <div className="info-row">
              <label>Status:</label>
              <Status value={movie.status} variant="display" onChange={e => updateMovie(movie.id, { status: e.target.value })} />
            </div>

            <div className="info-row">
              <label>Genres:</label>
              <div className="genres-list">
                {movie.genres && movie.genres.length > 0
                  ? movie.genres.map((genre) => (
                      <span key={genre} className="genre-badge">
                        {genre}
                      </span>
                    ))
                  : <p>No genres</p>}
              </div>
            </div>

            <div className="info-row">
              <label>Description:</label>
              <p>{movie.description || 'No description provided'}</p>
            </div>

            <div className="detail-actions">
              <button
                className="fav-toggle detail-fav"
                onClick={() => toggleFavorite(movie.id)}
                aria-label={movie.isFavorite ? 'Unfavorite' : 'Favorite'}
              >
                {movie.isFavorite ? <HeartIcon style={{ width: 20, height: 20 }} /> : <DisabledHeartIcon style={{ width: 20, height: 20 }} />}
              </button>
              <div className="rating">
                {[1,2,3,4,5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className="rating-star"
                    onClick={() => updateMovie(movie.id,{rating:n})}
                  >
                    {movie.rating >= n ? <StarIcon style={{ width: 20, height: 20 }} /> : <DisabledStarIcon style={{ width: 20, height: 20 }} />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <DeleteWindow
        open={showDelete}
        onCancel={handleDeleteCancel}
        onDelete={handleDeleteConfirm}
        message="Are you sure you want to delete this movie?"
      />
    </Layout>
  );
}
