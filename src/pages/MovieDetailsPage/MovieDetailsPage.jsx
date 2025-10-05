import { useState, useEffect } from 'react';
import { useParams, useLocation, Link, Outlet } from 'react-router-dom';
import { getMovieDetails, getImageUrl, getDefaultImage } from '../../services/moviesAPI';
import styles from './MovieDetailsPage.module.css';

export default function MovieDetailsPage() {
  const { movieId } = useParams();
  const location = useLocation();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const backLink = location.state?.from || '/movies';

  useEffect(() => {
    if (!movieId) return;

    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getMovieDetails(movieId);
        setMovie(data);
      } catch (err) {
        setError(err.message);
        console.error('Hata:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [movieId]);

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>⏳ Film detayları yükleniyor...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>❌ Hata: {error}</div>
        <Link to={backLink} className={styles.backLink}>⬅️ Geri Dön</Link>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className={styles.container}>
        <div className={styles.noMovie}>🎬 Film bulunamadı</div>
        <Link to={backLink} className={styles.backLink}>⬅️ Geri Dön</Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Geri dön butonu */}
      <Link to={backLink} className={styles.backLink}>
        ⬅️ Geri Dön
      </Link>

      {/* Film detayları */}
      <div className={styles.movieDetails}>
        <div className={styles.posterSection}>
          <img
            src={getImageUrl(movie.poster_path) || getDefaultImage()}
            alt={movie.title}
            className={styles.poster}
          />
        </div>
        
        <div className={styles.infoSection}>
          <h1 className={styles.title}>{movie.title}</h1>
          
          {movie.tagline && (
            <p className={styles.tagline}>"{movie.tagline}"</p>
          )}
          
          <div className={styles.rating}>
            <span className={styles.ratingStar}>⭐</span>
            <span className={styles.ratingValue}>
              {movie.vote_average?.toFixed(1)}/10 ({movie.vote_count} oy)
            </span>
          </div>

          <div className={styles.meta}>
            <div className={styles.metaItem}>
              <strong>📅 Çıkış Tarihi:</strong> {movie.release_date || 'Bilinmiyor'}
            </div>
            <div className={styles.metaItem}>
              <strong>⏱️ Süre:</strong> {movie.runtime ? `${movie.runtime} dakika` : 'Bilinmiyor'}
            </div>
            <div className={styles.metaItem}>
              <strong>🎭 Tür:</strong> 
              {movie.genres?.map(genre => genre.name).join(', ') || 'Bilinmiyor'}
            </div>
          </div>

          {movie.overview && (
            <div className={styles.overview}>
              <h3>📖 Konu</h3>
              <p>{movie.overview}</p>
            </div>
          )}

          {/* Alt navigasyon */}
          <nav className={styles.subNav}>
            <Link 
              to={`/movies/${movieId}/cast`}
              className={styles.subNavLink}
            >
              👥 Oyuncu Kadrosu
            </Link>
            <Link 
              to={`/movies/${movieId}/reviews`}
              className={styles.subNavLink}
            >
              📝 İncelemeler
            </Link>
          </nav>
        </div>
      </div>

      {/* Alt bileşenler için outlet */}
      <div className={styles.outletContainer}>
        <Outlet />
      </div>
    </div>
  );
}