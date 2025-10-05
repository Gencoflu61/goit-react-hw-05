import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '../../services/moviesAPI';
import MovieList from '../../components/MovieList/MovieList';
import css from './MoviesPage.module.css';

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('query') || '';

  useEffect(() => {
    if (!query) {
      setMovies([]);
      return;
    }

    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await searchMovies(query);
        setMovies(data.results || []);
      } catch (err) {
        setError(err.message);
        console.error('Hata:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const searchQuery = form.elements.search.value.trim();
    
    if (searchQuery) {
      setSearchParams({ query: searchQuery });
    }
  };

  return (
    <div className={css.container}>
      <h1 className={css.title}>🔍 Film Ara</h1>
      
      <form onSubmit={handleSubmit} className={css.searchForm}>
        <input
          type="text"
          name="search"
          defaultValue={query}
          placeholder="Film adı yazın..."
          className={css.searchInput}
        />
        <button type="submit" className={css.searchButton}>
          Ara
        </button>
      </form>

      {loading && <p className={css.loading}>⏳ Filmler aranıyor...</p>}
      
      {error && (
        <div className={css.error}>
          <p>❌ Hata: {error}</p>
        </div>
      )}
      
      {!loading && query && movies.length === 0 && !error && (
        <p className={css.noResults}>😞 "{query}" için film bulunamadı</p>
      )}
      
      {!loading && movies.length > 0 && (
        <div>
          <h2 className={css.resultsTitle}>
            "{query}" için {movies.length} film bulundu
          </h2>
          <MovieList movies={movies} />
        </div>
      )}
    </div>
  );
}