import { useNavigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import Button from '../core/Button';
import { ReactComponent as HeartIcon } from '../icons/Heart.svg';
import { ReactComponent as PlusIcon } from '../icons/Plus.svg';
import { ReactComponent as ArrowIcon } from '../icons/Arrow 1.svg';
import { ReactComponent as DeleteIcon } from '../icons/delete.svg';
import { ReactComponent as EditIcon } from '../icons/edit.svg';
import { MovieContext } from '../../context/MovieContext';
import './Navbar.css';
export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { deleteMovie } = useContext(MovieContext);
  const isAddOrEditPage = location.pathname === '/add' || location.pathname.startsWith('/edit');
  const isDetailPage = location.pathname.startsWith('/detail/');
  const detailId = isDetailPage ? parseInt(location.pathname.split('/')[2]) : null;

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-left">
          <button className="navbar-home" onClick={() => navigate('/')}
          >
            <ArrowIcon className="home-arrow" />
            <h2 className="navbar-title">Movie App</h2>
          </button>
        </div>
        <div className="navbar-right">
          <button
            className="navbar-icon"
            onClick={() => navigate('/favorites')}
            aria-label="Favorites"
          >
            <HeartIcon />
          </button>
          {isDetailPage ? (
            <>
              <Button
                variant="primary"
                onClick={() => {
                  if (detailId != null && window.confirm('Delete this movie?')) {
                    deleteMovie(detailId);
                    navigate('/');
                  }
                }}
              >
                <DeleteIcon className="btn-icon btn-icon-lg" /> Delete
              </Button>
              <Button
                variant="primary"
                onClick={() => navigate(`/edit/${detailId}`)}
              >
                <EditIcon className="btn-icon btn-icon-lg" /> Edit
              </Button>
            </>
          ) : (
            !isAddOrEditPage && (
              <Button variant="primary" onClick={() => navigate('/add')}>
                <PlusIcon className="btn-icon" /> Add
              </Button>
            )
          )}
        </div>
      </div>
    </nav>
  );
}
