import React,{useState, useEffect} from "react";
import './styles.css';
import MovieCard from "./MovieCard";

export default function MovieGrid({movies,watchlist,toggleWatchlist}) {


    const [searchTerm, setSearchTerm] = useState('');
    const [genre,setGenre] = useState('All');
    const [rating, setRating] = useState('All');
    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    }

    return (
        <div>
            <input type="text"
            className="search-input"
            placeHolder="Search Movies..."
            value={searchTerm} 
            onChange={handleSearchChange}/>
        <div className="filter-bar">
            <div className="filter-slot">
                <label>Genre</label>
                <select className="filter-dropdown" value={genre} onChange={(e) => setGenre(e.target.value)}>
                    <option value="All">All</option>
                    <option value="action">Action</option>
                    <option value="fantasy">Fantasy</option>
                    <option value="drama">Drama</option>
                    <option value="horror">Horror</option>    
                </select>
            </div>
            <div className="filter-slot">
                <label>Rating</label>
                <select className="filter-dropdown" value={rating} onChange={(e) => setRating(e.target.value)}>
                    <option value="All">All</option>
                    <option value="Good">Good</option>
                    <option value="Ok">Ok</option>
                    <option value="Bad">Bad</option>  
                </select>
            </div>

        </div>


            <div className='movies-grid'>
                {

                        movies.filter((movie)=> movie.title.includes(searchTerm) )
                        .filter((movie)=>{
                            if(genre === 'All') return true;
                            return movie.genre===genre;
                        })
                        .filter((movie)=>{
                            if(rating === 'All')    return true;
                            if(rating === 'Good')   return movie.rating >= 8;
                            if(rating === 'Ok')     return movie.rating >= 5 && movie.rating < 8;
                            if(rating === 'Bad')    return movie.rating < 5;
                        })
                        .map((movie) => (

                                <MovieCard key={movie.id} movie={movie} toggleWatchlist={toggleWatchlist}
                                isWatchlisted={watchlist.includes(movie.id)}
                                />
                            
                        )
                    )
                }
            </div> 
        </div>   
    );

}