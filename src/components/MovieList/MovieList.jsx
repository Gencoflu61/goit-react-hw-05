import { Link, useLocation } from 'react-router-dom';
import { getImageUrl, getDefaultImage } from '../../services/moviesAPI';
import css from './MovieList.module.css';

export default function MovieList({ movies }) {
  const location = useLocation();

  return (
    <div className={css.movieGrid}>
      {movies.map(movie => (
        <div key={movie.id} className={css.movieCard}>
          <Link 
            to={`/movies/${movie.id}`}
            state={{ from: location }}
            className={css.link}
          >
            <img
              src={getImageUrl(movie.poster_path) || getDefaultImage()}
              alt={movie.title}
              className={css.poster}
            />
            <div className={css.info}>
              <h3 className={css.title}>{movie.title}</h3>
              <p className={css.year}>
                {movie.release_date ? new Date(movie.release_date).getFullYear() : 'Tarih Yok'}
              </p>
              <p className={css.rating}>⭐ {movie.vote_average?.toFixed(1) || '?'}/10</p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}