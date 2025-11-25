import React from 'react';

function MovieDetail({ movie, onClose }) {
    if (!movie) return null;

    return (
        <div 
            id="bg-painel-oculto" 
            onClick={(e) => e.target.id === 'bg-painel-oculto' && onClose()}
        >
            <div id="painel-oculto">
                <img 
                    id="painel-poster" 
                    src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=Sem+Poster"} 
                    alt="Poster"
                />
                <h2 id="painel-titulo">{movie.Title}</h2>
                <table>
                    <tbody>
                        <tr><th>Ano:</th><td>{movie.Year}</td></tr>
                        <tr><th>Duração:</th><td>{movie.Runtime}</td></tr>
                        <tr><th>Gênero:</th><td>{movie.Genre}</td></tr>
                        <tr><th>Diretor:</th><td>{movie.Director}</td></tr>
                        <tr><th>Escritores:</th><td>{movie.Writer}</td></tr>
                        <tr><th>Atores:</th><td>{movie.Actors}</td></tr>
                    </tbody>
                </table>
                <hr/>
                <p id="sinopse">{movie.Plot}</p>
                <button id="btn-fechar" onClick={onClose}>Fechar</button>
            </div>
        </div>
    );
}

export default MovieDetail;