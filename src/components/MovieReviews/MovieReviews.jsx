import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieReviews } from '../../services/moviesAPI';
import css from './MovieReviews.module.css';

export default function MovieReviews() {
  const { movieId } = useParams();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movieId) return;

    const fetchMovieReviews = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getMovieReviews(movieId);
        setReviews(data.results || []);
      } catch (err) {
        setError(err.message);
        console.error('Hata:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieReviews();
  }, [movieId]);

  if (loading) {
    return (
      <div className={css.container}>
        <div className={css.loading}>⏳ İncelemeler yükleniyor...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={css.container}>
        <div className={css.error}>❌ Hata: {error}</div>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className={css.container}>
        <div className={css.noReviews}>📝 Bu film için henüz inceleme bulunmuyor</div>
      </div>
    );
  }

  return (
    <div className={css.container}>
      <h2 className={css.title}>📝 İncelemeler ({reviews.length} inceleme)</h2>
      
      <div className={css.reviewsList}>
        {reviews.map(review => (
          <div key={review.id} className={css.reviewCard}>
            <div className={css.reviewHeader}>
              <div className={css.authorInfo}>
                <h3 className={css.authorName}>{review.author}</h3>
                {review.author_details?.rating && (
                  <div className={css.rating}>
                    ⭐ {review.author_details.rating}/10
                  </div>
                )}
              </div>
              
              {review.created_at && (
                <div className={css.date}>
                  {new Date(review.created_at).toLocaleDateString('tr-TR')}
                </div>
              )}
            </div>

            <div className={css.reviewContent}>
              <p className={css.reviewText}>
                {review.content.length > 500 
                  ? `${review.content.substring(0, 500)}...` 
                  : review.content
                }
              </p>
              
              {review.content.length > 500 && (
                <a 
                  href={review.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={css.readMore}
                >
                  Devamını oku →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}