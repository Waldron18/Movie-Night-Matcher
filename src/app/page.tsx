"use client";

import { useState, useEffect, useCallback } from "react";
import { Movie } from "../types/movie";
import MovieCard from "../components/MovieCard";
import MatchModal from "../components/MatchModal";
import { Film, Flame, Sparkles, RefreshCw, Heart, X as XIcon } from "lucide-react";

const GENRES = [
  { id: "all", name: "Trending" },
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 27, name: "Horror" },
  { id: 878, name: "Sci-Fi" },
  { id: 18, name: "Drama" },
  { id: 16, name: "Animation" },
];

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedGenre, setSelectedGenre] = useState<string | number>("all");
  const [matchedMovie, setMatchedMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchMovies = useCallback(async (genre: string | number) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/movies?genre=${genre}`);
      const data = await res.json();
      setMovies(data.movies || []);
      setCurrentIndex(0);
    } catch (err) {
      console.error(err);
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const res = await fetch(`/api/movies?genre=${selectedGenre}`);
        const data = await res.json();
        if (!ignore) {
          setMovies(data.movies || []);
          setCurrentIndex(0);
        }
      } catch (err) {
        if (!ignore) {
          console.error(err);
          setMovies([]);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [selectedGenre]);

  const handleGenreChange = (genreId: string | number) => {
    setIsLoading(true);
    setSelectedGenre(genreId);
  };

  const handleSwipe = (direction: "left" | "right") => {
    const current = movies[currentIndex];
    if (direction === "right" && current) {
      setMatchedMovie(current);
    }
    setCurrentIndex((prev) => prev + 1);
  };

  const currentMovie = movies[currentIndex];
  const nextMovie = movies[currentIndex + 1];

  return (
    <div className="min-h-screen bg-[#090a0f] text-zinc-100 font-sans antialiased relative overflow-hidden flex flex-col justify-between">
      {/* Navigation */}
      <header className="border-b border-white/[0.06] backdrop-blur-xl sticky top-0 z-40 bg-[#090a0f]/80">
        <div className="max-w-md mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-rose-500">
              <Film className="w-4 h-4" />
            </div>
            <span className="font-semibold text-sm tracking-tight text-white">
              Movie Night <span className="text-zinc-500 font-normal">/ Matcher</span>
            </span>
          </div>
          <div className="flex items-center space-x-1.5 text-xs text-amber-400 font-mono bg-zinc-900/60 border border-white/[0.08] px-2.5 py-1 rounded-full">
            <Flame className="w-3.5 h-3.5 fill-amber-400" />
            <span>TMDB Live</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-md mx-auto w-full px-6 py-6 flex-1 flex flex-col items-center justify-center space-y-6">
        {/* Genre Selector Pills */}
        <div className="w-full flex space-x-1.5 overflow-x-auto pb-2 scrollbar-none">
          {GENRES.map((g) => (
            <button
              key={g.id}
              onClick={() => handleGenreChange(g.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition border ${
                selectedGenre === g.id
                  ? "bg-white text-zinc-950 border-white font-semibold"
                  : "bg-zinc-900/60 border-white/[0.08] text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>

        {/* Swipe Deck Container */}
        <div className="relative w-full h-[520px]">
          {isLoading ? (
            <div className="w-full h-full rounded-3xl bg-zinc-900/50 border border-white/10 flex flex-col items-center justify-center space-y-3">
              <RefreshCw className="w-6 h-6 animate-spin text-zinc-500" />
              <span className="text-xs text-zinc-500 font-mono">Fetching catalog...</span>
            </div>
          ) : currentMovie ? (
            <>
              {nextMovie && <MovieCard movie={nextMovie} onSwipe={() => {}} isFront={false} />}
              <MovieCard movie={currentMovie} onSwipe={handleSwipe} isFront={true} />
            </>
          ) : (
            <div className="w-full h-full rounded-3xl bg-zinc-900/30 border border-white/10 flex flex-col items-center justify-center text-center p-8 space-y-4">
              <Sparkles className="w-8 h-8 text-zinc-600 mx-auto" />
              <h3 className="text-lg font-bold text-white">Deck Complete!</h3>
              <p className="text-xs text-zinc-400">
                You&apos;ve swiped through all movies in this category.
              </p>
              <button
                onClick={() => fetchMovies(selectedGenre)}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-white rounded-xl transition border border-white/10"
              >
                Reset Deck
              </button>
            </div>
          )}
        </div>

        {/* Action Controls */}
        {currentMovie && !isLoading && (
          <div className="flex items-center justify-center space-x-6 pt-2">
            <button
              onClick={() => handleSwipe("left")}
              className="w-14 h-14 rounded-full bg-zinc-900/80 border border-white/10 flex items-center justify-center text-rose-400 hover:scale-110 active:scale-95 transition shadow-lg cursor-pointer"
            >
              <XIcon className="w-6 h-6" />
            </button>
            <button
              onClick={() => handleSwipe("right")}
              className="w-14 h-14 rounded-full bg-white text-zinc-950 flex items-center justify-center hover:scale-110 active:scale-95 transition shadow-lg shadow-white/10 cursor-pointer"
            >
              <Heart className="w-6 h-6 fill-zinc-950" />
            </button>
          </div>
        )}
      </main>

      {/* Match Celebration Modal */}
      <MatchModal movie={matchedMovie} onClose={() => setMatchedMovie(null)} />

      {/* Footer */}
      <footer className="py-4 text-center text-[11px] text-zinc-600 font-mono">
        Movie Night Matcher • Powered by TMDB API
      </footer>
    </div>
  );
}