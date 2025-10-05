import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieCredits, getImageUrl, getDefaultImage } from '../../services/moviesAPI';
import css from './MovieCast.module.css';

export default function MovieCast() {
  const { movieId } = useParams();
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movieId) return;

    const fetchMovieCast = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getMovieCredits(movieId);
        // İlk 20 oyuncuyu al (daha fazlasını göstermeyelim)
        setCast(data.cast?.slice(0, 20) || []);
      } catch (err) {
        setError(err.message);
        console.error('Hata:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieCast();
  }, [movieId]);

  if (loading) {
    return (
      <div className={css.container}>
        <div className={css.loading}>⏳ Oyuncu kadrosu yükleniyor...</div>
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

  if (cast.length === 0) {
    return (
      <div className={css.container}>
        <div className={css.noCast}>🎭 Bu film için oyuncu bilgisi bulunamadı</div>
      </div>
    );
  }

  return (
    <div className={css.container}>
      <h2 className={css.title}>👥 Oyuncu Kadrosu ({cast.length} oyuncu)</h2>
      
      <div className={css.castGrid}>
        {cast.map(actor => (
          <div key={actor.id} className={css.actorCard}>
            <div className={css.actorImage}>
              <img
                src={getImageUrl(actor.profile_path) || getDefaultImage()}
                alt={actor.name}
                className={css.image}
              />
            </div>
            
            <div className={css.actorInfo}>
              <h3 className={css.actorName}>{actor.name}</h3>
              <p className={css.character}>
                <strong>Rol:</strong> {actor.character || 'Bilinmiyor'}
              </p>
              
              {actor.known_for_department && (
                <p className={css.department}>
                  <strong>Departman:</strong> {actor.known_for_department}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}