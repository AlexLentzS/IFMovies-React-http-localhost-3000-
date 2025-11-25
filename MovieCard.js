import React from 'react';

function MovieCard({ movie, onSelect }) {
    return (
        <div className="card">
            <img 
                src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=Sem+Poster"} 
                alt={movie.Title} 
                onClick={() => onSelect(movie.imdbID)}
            />
            <div className="info">
                <p className="nome-filme">{movie.Title}</p>
                <p className="ano-filme">{movie.Year}</p>
            </div>
        </div>
    );
}

export default MovieCard;