import { useState, useEffect } from 'react';
import { getTrendingMovies } from '../../services/moviesAPI';
import MovieList from '../../components/MovieList/MovieList';
import styles from './HomePage.module.css';

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getTrendingMovies();
        setMovies(data.results || []);
      } catch (err) {
        setError(err.message);
        console.error('Hata:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingMovies();
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🎬 Trend Filmler</h1>
      
      {loading && <p className={styles.loading}>⏳ Filmler yükleniyor...</p>}
      
      {error && (
        <div className={styles.error}>
          <p>❌ Hata: {error}</p>
        </div>
      )}
      
      {!loading && !error && movies.length > 0 && (
        <MovieList movies={movies} />
      )}
      
      {!loading && !error && movies.length === 0 && (
        <p className={styles.noMovies}>📽️ Henüz film bulunamadı</p>
      )}
    </div>
  );
}