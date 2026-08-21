import { Movie, WatchProvidersResponse } from "@/types/movie";

const API_KEY = process.env.TMDB_API_KEY || "8c3fcb9dd253d777acd2da3295550cb0";
const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchTrendingMovies(page = 1): Promise<Movie[]> {
  const url = `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&page=${page}`;
  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("TMDB Trending Fetch Error:", res.status, errorText);
    return [];
  }

  const data = await res.json();
  return (data.results || []) as Movie[];
}

export async function fetchMoviesByGenre(genreId: number, page = 1): Promise<Movie[]> {
  const url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&sort_by=popularity.desc&page=${page}`;
  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("TMDB Genre Fetch Error:", res.status, errorText);
    return [];
  }

  const data = await res.json();
  return (data.results || []) as Movie[];
}

export async function fetchMovieProviders(movieId: number): Promise<WatchProvidersResponse> {
  const url = `${BASE_URL}/movie/${movieId}/watch/providers?api_key=${API_KEY}`;
  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    return { results: {} };
  }

  return res.json();
}