import { NextResponse } from "next/server";
import { fetchTrendingMovies, fetchMoviesByGenre } from "@/lib/tmdb";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const genre = searchParams.get("genre");
    const page = parseInt(searchParams.get("page") || "1", 10);

    const movies = genre && genre !== "all"
      ? await fetchMoviesByGenre(Number(genre), page)
      : await fetchTrendingMovies(page);

    return NextResponse.json({ movies }, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}