import { Link } from 'react-router-dom';
import css from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <div className={css.container}>
      <div className={css.content}>
        <div className={css.errorCode}>404</div>
        <h1 className={css.title}>Sayfa Bulunamadı</h1>
        <p className={css.message}>
          Aradığınız sayfa mevcut değil veya taşınmış olabilir.
        </p>
        
        <div className={css.actions}>
          <Link to="/" className={css.homeButton}>
            🏠 Ana Sayfaya Dön
          </Link>
          <Link to="/movies" className={css.moviesButton}>
            🔍 Film Ara
          </Link>
        </div>

        <div className={css.funMessage}>
          <p>🎬 Belki de aradığın film henüz çekilmedi!</p>
        </div>
      </div>
    </div>
  );
}