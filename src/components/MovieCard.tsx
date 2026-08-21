"use client";

import React from "react";
import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { Movie } from "@/types/movie";
import { Star, ThumbsUp, ThumbsDown, Info } from "lucide-react";

interface MovieCardProps {
  movie: Movie;
  onSwipe: (direction: "left" | "right") => void;
  isFront: boolean;
}

export default function MovieCard({ movie, onSwipe, isFront }: MovieCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);
  const opacityLike = useTransform(x, [20, 100], [0, 1]);
  const opacityPass = useTransform(x, [-20, -100], [0, 1]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 100) {
      onSwipe("right");
    } else if (info.offset.x < -100) {
      onSwipe("left");
    }
  };

  const imageSrc = movie.poster_path
    ? `${process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE}/w500${movie.poster_path}`
    : "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=500";

  return (
    <motion.div
      style={{
        x: isFront ? x : 0,
        rotate: isFront ? rotate : 0,
        zIndex: isFront ? 10 : 0,
      }}
      drag={isFront ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className={`absolute inset-0 w-full h-[520px] rounded-3xl overflow-hidden bg-zinc-900 border border-white/10 shadow-2xl select-none cursor-grab active:cursor-grabbing ${
        !isFront ? "scale-95 translate-y-3 opacity-60 pointer-events-none" : ""
      }`}
    >
      {/* Movie Poster */}
      <img
        src={imageSrc}
        alt={movie.title}
        className="w-full h-full object-cover pointer-events-none"
      />

      {/* Gradient Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent pointer-events-none" />

      {/* Swipe Badges (Like / Pass) */}
      {isFront && (
        <>
          <motion.div
            style={{ opacity: opacityLike }}
            className="absolute top-6 right-6 border-2 border-emerald-400 bg-emerald-950/80 px-4 py-1.5 rounded-full text-emerald-400 font-bold text-sm tracking-wider flex items-center space-x-1 uppercase"
          >
            <ThumbsUp className="w-4 h-4" />
            <span>Match</span>
          </motion.div>
          <motion.div
            style={{ opacity: opacityPass }}
            className="absolute top-6 left-6 border-2 border-rose-500 bg-rose-950/80 px-4 py-1.5 rounded-full text-rose-400 font-bold text-sm tracking-wider flex items-center space-x-1 uppercase"
          >
            <ThumbsDown className="w-4 h-4" />
            <span>Pass</span>
          </motion.div>
        </>
      )}

      {/* Movie Details Footer */}
      <div className="absolute bottom-0 inset-x-0 p-6 space-y-2 pointer-events-none">
        <div className="flex items-center space-x-2">
          <span className="flex items-center text-amber-400 text-xs font-semibold bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10">
            <Star className="w-3 h-3 fill-amber-400 mr-1" />
            {movie.vote_average.toFixed(1)}
          </span>
          <span className="text-zinc-400 text-xs font-mono">
            {movie.release_date ? movie.release_date.substring(0, 4) : "N/A"}
          </span>
        </div>

        <h2 className="text-2xl font-black text-white leading-tight">
          {movie.title}
        </h2>

        <p className="text-xs text-zinc-300 line-clamp-3 leading-relaxed">
          {movie.overview}
        </p>
      </div>
    </motion.div>
  );
}