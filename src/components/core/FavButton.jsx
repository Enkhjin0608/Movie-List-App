import './FavButton.css';
import { ReactComponent as HeartIcon } from '../icons/Heart.svg';
import { ReactComponent as DisabledHeartIcon } from '../icons/DisabledHeart.svg';
import useToggle from '../../hooks/useToggle';

export default function FavButton({ initial = false, onChange, onClick, iconSize = 24 }) {
  const [fav, toggleFav] = useToggle(initial);

  const handleClick = (e) => {
    if (onClick) onClick(e);
    toggleFav();
    if (onChange) onChange(!fav);
  };

  return (
    <button className="fav-btn" onClick={handleClick}>
      {fav ? <HeartIcon style={{ width: iconSize, height: iconSize }} /> : <DisabledHeartIcon style={{ width: iconSize, height: iconSize }} />}
    </button>
  );
}
