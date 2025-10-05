
import axios from 'axios';

const API_KEY = '31537460e1a179eb456191c366c87865';
const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMTUzNzQ2MGUxYTE3OWViNDU2MTkxYzM2NmM4Nzg2NSIsIm5iZiI6MTc1Mzc5NTc1My43MzgsInN1YiI6IjY4ODhjY2E5MjIzMTAyYmMzZTU1ZmRmOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Vr5OnDyKMNxgS8s4bwbMeXUdQ3oXlZeWddAP6AwcI2A';

const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// Axios ayarları
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${ACCESS_TOKEN}`,
  },
});

// Trend filmleri getir
export const getTrendingMovies = async () => {
  try {
    const response = await api.get('/trending/movie/day');
    return response.data;
  } catch (error) {
    console.error('Trend filmler hatası:', error);
    throw new Error('Trend filmler yüklenirken hata oluştu');
  }
};

// Film ara
export const searchMovies = async (query) => {
  try {
    const response = await api.get('/search/movie', {
      params: {
        query,
        include_adult: false,
        language: 'en-US',
        page: 1,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Film arama hatası:', error);
    throw new Error('Film aranırken hata oluştu');
  }
};

// Film detaylarını getir
export const getMovieDetails = async (movieId) => {
  try {
    const response = await api.get(`/movie/${movieId}`);
    return response.data;
  } catch (error) {
    console.error('Film detay hatası:', error);
    throw new Error('Film detayları yüklenirken hata oluştu');
  }
};

// Film kadrosunu getir
export const getMovieCredits = async (movieId) => {
  try {
    const response = await api.get(`/movie/${movieId}/credits`);
    return response.data;
  } catch (error) {
    console.error('Kadro hatası:', error);
    throw new Error('Film kadrosu yüklenirken hata oluştu');
  }
};

// Film incelemelerini getir
export const getMovieReviews = async (movieId) => {
  try {
    const response = await api.get(`/movie/${movieId}/reviews`);
    return response.data;
  } catch (error) {
    console.error('İnceleme hatası:', error);
    throw new Error('Film incelemeleri yüklenirken hata oluştu');
  }
};

// Resim URL'si oluştur
export const getImageUrl = (path) => {
  return path ? `${IMAGE_BASE_URL}${path}` : null;
};

// Varsayılan resim (resim yoksa)
export const getDefaultImage = () => {
  return 'https://via.placeholder.com/500x750?text=Resim+Yok';
};

export default api;