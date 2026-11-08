import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/globals.css';
import { MovieProvider } from './context/MovieContext';
import Home from './components/pages/Home';
import ToWatch from './components/pages/ToWatch';
import Watching from './components/pages/Watching';
import Watched from './components/pages/Watched';
import Favorites from './components/pages/Favorites';
import Detail from './components/pages/Detail';
import Edit from './components/pages/Edit';
import Add from './components/pages/Add';

function App() {
  return (
    <MovieProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/to-watch" element={<ToWatch />} />
          <Route path="/watching" element={<Watching />} />
          <Route path="/watched" element={<Watched />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/add" element={<Add />} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/edit/:id" element={<Edit />} />
        </Routes>
      </Router>
    </MovieProvider>
  );
}

export default App;
