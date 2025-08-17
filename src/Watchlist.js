import React,{useState, useEffect} from "react";
import MovieCardWatchList from './MovieCardWatchList';
import './styles.css';


export default function Watchlist({movies,watchlist,toggleWatchlist}){

 return (
    <div>
        <h1 className="title">My Watch List</h1>

    <div>
            <div className='movies-grid'>
                {

                        movies
                        .filter((movie) => watchlist.includes(movie.id))
                        .map((movie) => (

                                <MovieCardWatchList key={movie.id} movie={movie} toggleWatchlist={toggleWatchlist}/>
                            
                        )
                    )
                }
            </div> 
        </div>   
    </div>
    );

}