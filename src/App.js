import logo from './logo.svg';
import './App.css';

// Components and router imports
import { BrowserRouter as Router, Route, Link, Routes } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import Movie from './Movie';
import About from './About';

function App() {
  return (
      <Router>
        <Navbar />

      <div className='App'>
  <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Movie/:id' element={<Movie />} />
          <Route path='/About' element={<About />} />
        </Routes>
      </div>
      
      </Router>
  );
}

export default App;
