"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { Movie, WatchProvider } from "../types/movie";
import { Sparkles, X, Clapperboard, Tv } from "lucide-react";

interface MatchModalProps {
  movie: Movie | null;
  onClose: () => void;
}

export default function MatchModal({ movie, onClose }: MatchModalProps) {
  const [providers, setProviders] = useState<WatchProvider[]>([]);

  useEffect(() => {
    if (movie) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });

      // Fetch streaming providers for matched movie
      fetch(`https://api.themoviedb.org/3/movie/${movie.id}/watch/providers?api_key=8c3fcb9dd253d777acd2da3295550cb0`)
        .then((res) => res.json())
        .then((data) => {
          const usProviders = data.results?.US?.flatrate || data.results?.IN?.flatrate || [];
          setProviders(usProviders);
        })
        .catch(() => setProviders([]));
    }
  }, [movie]);

  if (!movie) return null;

  const imageSrc = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=500";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-zinc-900 border border-white/10 rounded-3xl max-w-sm w-full p-6 text-center space-y-5 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white p-2 rounded-full bg-zinc-800/80 border border-white/5 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 border border-emerald-800/50 text-emerald-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>It&apos;s a Movie Night Match!</span>
        </div>

        <div className="w-32 h-48 mx-auto rounded-2xl overflow-hidden shadow-xl border border-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageSrc} alt={movie.title} className="w-full h-full object-cover" />
        </div>

        <div className="space-y-1">
          <h3 className="text-xl font-bold text-white leading-tight">{movie.title}</h3>
          <p className="text-xs text-zinc-400 font-mono">
            Rating: {movie.vote_average.toFixed(1)} / 10 • {movie.release_date ? movie.release_date.substring(0, 4) : "N/A"}
          </p>
        </div>

        {/* Streaming Providers List */}
        {providers.length > 0 && (
          <div className="space-y-2 pt-1 border-t border-white/[0.08]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center justify-center gap-1.5">
              <Tv className="w-3 h-3 text-indigo-400" />
              Stream Available On
            </span>
            <div className="flex flex-wrap justify-center gap-2">
              {providers.slice(0, 4).map((p) => (
                <div
                  key={p.provider_id}
                  className="flex items-center gap-1.5 bg-zinc-950/80 border border-white/10 px-2.5 py-1 rounded-lg"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://image.tmdb.org/t/p/original${p.logo_path}`}
                    alt={p.provider_name}
                    className="w-4 h-4 rounded"
                  />
                  <span className="text-[11px] text-zinc-200">{p.provider_name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-2">
          <a
            href={`https://www.themoviedb.org/movie/${movie.id}`}
            target="_blank"
            rel="noreferrer"
            className="w-full bg-white text-zinc-950 hover:bg-zinc-200 font-medium py-3 rounded-xl transition flex items-center justify-center space-x-2 text-xs"
          >
            <Clapperboard className="w-4 h-4" />
            <span>View TMDB Details & Trailers</span>
          </a>
        </div>
      </div>
    </div>
  );
}