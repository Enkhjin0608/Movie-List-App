import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../layout/Layout';
import CustomInput from '../core/CustomInput';
import Button from '../core/Button';
import Status from '../core/Status';
import { ReactComponent as CloudIcon } from '../icons/cloud.svg';
import { MovieContext } from '../../context/MovieContext';
import './Add.css';

export default function Add() {
  const navigate = useNavigate();
  const { addMovie } = useContext(MovieContext);
  const [formData, setFormData] = useState({
    title: '',
    director: '',
    year: '',
    duration: '',
    genres: [],
    poster: '',
    status: 'To Watch',
    description: ''
  });
  const [genreInput, setGenreInput] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData({
          ...formData,
          poster: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    if (type === 'file') {
      handleFileChange(e);
      return;
    }
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddGenre = () => {
    if (genreInput.trim() && !formData.genres.includes(genreInput.trim())) {
      setFormData({
        ...formData,
        genres: [...formData.genres, genreInput.trim()]
      });
      setGenreInput('');
    }
  };

  const handleRemoveGenre = (genre) => {
    setFormData({
      ...formData,
      genres: formData.genres.filter(g => g !== genre)
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Please enter a movie title');
      return;
    }
    addMovie(formData);
    navigate('/');
  };

  return (
    <Layout>
      <div className="add-page">
        <form className="add-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <CustomInput
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter Title"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="director">Director</label>
            <CustomInput
              id="director"
              name="director"
              value={formData.director}
              onChange={handleChange}
              placeholder="Director Name"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="year">Year</label>
              <CustomInput
                id="year"
                name="year"
                value={formData.year}
                onChange={handleChange}
                placeholder="Enter Year"
                type="number"
              />
            </div>

            <div className="form-group">
              <label htmlFor="duration">Duration</label>
              <CustomInput
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="e.g. 120 min"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Genre</label>
            <div className="genre-input-group">
              {formData.genres.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  className="genre-tag"
                  onClick={() => handleRemoveGenre(genre)}
                >
                  {genre} ✕
                </button>
              ))}
              <CustomInput
                value={genreInput}
                onChange={(e) => setGenreInput(e.target.value)}
                placeholder="Add Genre"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddGenre())}
              />
              <button
                type="button"
                className="genre-add-btn"
                onClick={handleAddGenre}
              >
                +
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Upload Poster</label>
            <div className="poster-upload">
              <input
                type="file"
                id="poster-input"
                name="poster"
                accept="image/*"
                onChange={handleChange}
                style={{ display: 'none' }}
              />
              <label htmlFor="poster-input" className="upload-label">
                {formData.poster ? (
                  <img src={formData.poster} alt="preview" className="upload-preview" />
                ) : (
                  <CloudIcon />
                )}
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>Status</label>
            <Status 
              value={formData.status} 
              onChange={handleChange}
              variant="selection"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <CustomInput
              id="description"
              name="description"
              as="textarea"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description"
            />
          </div>

          <div className="form-actions">
            <Button onClick={() => navigate('/')}>Cancel</Button>
            <Button type="submit" variant="primary">Save Movie</Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
