import './SearchBar.css';
import CustomInput from './CustomInput';
import { ReactComponent as SearchIcon } from '../icons/Search.svg';

export default function SearchBar({ placeholder = 'Search movies...', value, onChange }) {
  return (
    <div className="search-bar">
      <CustomInput
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      <SearchIcon className="search-icon" />
    </div>
  );
}
