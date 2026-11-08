import './Card.css';
import FavButton from './FavButton';
import Genre from './Genre';
import Status from './Status';

export default function Card({
  poster,
  title,
  duration,
  director,
  date,
  genres = [],
  value = 'To Watch',
  onFavoriteChange,
  onStatusChange,
  initialFavorite = false,
  onCardClick,
}) {
  return (
    <div className="card" onClick={onCardClick}>
      <div className="card-poster">
        <img src={poster} alt={title} />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        {duration && <p className="card-info">Duration: {duration}</p>}
        {director && <p className="card-info">Director: {director}</p>}
        {date && <p className="card-info">Date: {date}</p>}

        <div className="card-genres">
          {genres.map((genre, idx) => (
            <Genre key={idx} label={genre} />
          ))}
        </div>

        <div className="card-bottom">
          <FavButton
            initial={initialFavorite}
            onChange={onFavoriteChange}
            onClick={e => e.stopPropagation()}
            iconSize={20}
          />
          <Status
            value={value}
            onChange={e => {
              if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
              if (onStatusChange) onStatusChange(e.target ? e.target.value : e);
            }}
            variant="display"
            onClick={e => e && typeof e.stopPropagation === 'function' && e.stopPropagation()}
          />
        </div>
      </div>
    </div>
  );
}
