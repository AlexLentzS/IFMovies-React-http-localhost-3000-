import React, { useState } from 'react';
import './App.css';
import MovieCard from './MovieCard';
import MovieDetail from './MovieDetail';

function App() {
    const [searchTerm, setSearchTerm] = useState('');
    const [movies, setMovies] = useState([]);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [loading, setLoading] = useState(false);

    const API_KEY = "13a53135";

    const pesquisarFilmes = async () => {
        if(searchTerm.trim() === "") return;
        
        setLoading(true);
        try {
            const response = await fetch(`https://www.omdbapi.com/?s=${searchTerm}&apikey=${API_KEY}`);
            const data = await response.json();

            if (data.Response === "True") {
                setMovies(data.Search);
            } else {
                setMovies([]);
                alert("Nenhum filme encontrado!");
            }
        } catch (error) {
            console.error("Erro na busca:", error);
        } finally {
            setLoading(false);
        }
    };

    const mostrarDetalhes = async (idFilme) => {
        try {
            const response = await fetch(`https://www.omdbapi.com/?i=${idFilme}&plot=full&apikey=${API_KEY}`);
            const data = await response.json();
            setSelectedMovie(data);
        } catch (error) {
            console.error("Erro ao buscar detalhes:", error);
        }
    };

    return (
        <div className="App">
            <header id="cabecalho">
                <p className="logo">IFMovies React</p>
                <div className="pesquisa">
                    <input 
                        id="inPesquisa" 
                        type="search" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && pesquisarFilmes()}
                        placeholder="Digite o nome do filme..."
                    />
                    <button id="btnPesquisar" onClick={pesquisarFilmes}>
                        Pesquisar
                    </button>
                </div>
            </header>

            <main id="conteudo">
                {loading && <p style={{color: 'white'}}>Carregando...</p>}
                
                {!loading && movies.map((movie) => (
                    <MovieCard 
                        key={movie.imdbID} 
                        movie={movie} 
                        onSelect={mostrarDetalhes} 
                    />
                ))}
            </main>

            {selectedMovie && (
                <MovieDetail 
                    movie={selectedMovie} 
                    onClose={() => setSelectedMovie(null)} 
                />
            )}
        </div>
    );
}

export default App;