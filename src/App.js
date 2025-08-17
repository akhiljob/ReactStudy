import logo from './logo.svg';
import './App.css';
import './styles.css';
import Header from './Header';
import Footer from './Footer';
import MovieGrid from './MovieGrid';
import Watchlist from './Watchlist';
import {BrowserRouter as Router, Route, Routes, Link}from 'react-router-dom';
import React,{useState, useEffect} from "react";


function App() {

    const [movies, setMovies] = useState([]);

    const [watchlist, setWatchlist] = useState([]);
    useEffect(() => {
        fetch('movies.json').then(response => response.json())
        .then(data => setMovies(data));
    }, []);

const toggleWatchlist = (movie) => {
    if(watchlist.includes(movie)) {
        setWatchlist(watchlist.filter((m) => m !== movie));
    } else {
        setWatchlist([...watchlist, movie]);
    }
}

  return (
    <div className="App">
      <Header></Header>
      <Router>
        <nav>
          <ul className="nav-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/watchlist">Watch List</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<MovieGrid movies={movies} watchlist={watchlist} toggleWatchlist={toggleWatchlist}/>} />
          <Route path="/watchlist" element={<Watchlist movies={movies} watchlist={watchlist} toggleWatchlist={toggleWatchlist}/>} />
        </Routes>
      </Router>
      <div className="container">
        <Footer></Footer>
      </div>
    </div>
  );
}

export default App;
