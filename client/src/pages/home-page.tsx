import { useMovies } from "@/hooks/use-movies";
import { MovieCard } from "@/components/movie-card";
import { Button } from "@/components/ui/button";
import { Play, Info, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function HomePage() {
  const { data: movies, isLoading } = useMovies();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  const featuredMovie = movies?.[0];
  const trendingMovies = movies?.slice(0, 5) || [];
  const actionMovies = movies?.filter(m => m.genre.includes("Action")) || [];
  const dramaMovies = movies?.filter(m => m.genre.includes("Drama")) || [];

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden">
      {/* Hero Section */}
      {featuredMovie ? (
        <div className="relative h-[85vh] w-full">
          <div className="absolute inset-0">
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent z-10" />
            
            <img 
              src={featuredMovie.posterUrl} 
              alt={featuredMovie.title}
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="relative z-20 h-full flex flex-col justify-center px-4 md:px-12 max-w-7xl mx-auto pt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 max-w-3xl leading-tight text-shadow-lg">
                {featuredMovie.title}
              </h1>
              
              <div className="flex items-center gap-4 text-white/90 mb-6 text-lg font-medium">
                <span className="text-green-400 font-bold">{featuredMovie.rating} Match</span>
                <span>{featuredMovie.year}</span>
                <span className="border px-1 border-white/40 text-sm rounded">{featuredMovie.rating}</span>
                <span>{featuredMovie.duration}m</span>
              </div>

              <p className="text-lg text-white/80 max-w-2xl mb-8 line-clamp-3 leading-relaxed text-shadow">
                {featuredMovie.description}
              </p>

              <div className="flex items-center gap-4">
                <Link href={`/movies/${featuredMovie.id}`}>
                  <Button size="lg" className="h-14 px-8 text-lg font-bold gap-2 bg-white text-black hover:bg-white/90">
                    <Play className="fill-black w-6 h-6" /> Play
                  </Button>
                </Link>
                <Link href={`/movies/${featuredMovie.id}`}>
                  <Button size="lg" variant="secondary" className="h-14 px-8 text-lg font-bold gap-2 bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm">
                    <Info className="w-6 h-6" /> More Info
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      ) : (
        <div className="h-[50vh] flex items-center justify-center text-white/50">
          No movies available.
        </div>
      )}

      {/* Content Rows */}
      <div className="relative z-20 -mt-20 space-y-12 pl-4 md:pl-12">
        <MovieRow title="Trending Now" movies={trendingMovies} />
        <MovieRow title="Action Thrillers" movies={actionMovies} />
        <MovieRow title="Award-Winning Dramas" movies={dramaMovies} />
      </div>
    </div>
  );
}

function MovieRow({ title, movies }: { title: string, movies: any[] }) {
  if (movies.length === 0) return null;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white group cursor-pointer hover:text-primary transition-colors flex items-center gap-2">
        {title} 
        <span className="text-sm font-normal text-primary opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0 transform duration-300">Explore all &gt;</span>
      </h2>
      
      <div className="flex gap-4 overflow-x-auto pb-8 pt-2 scrollbar-hide snap-x">
        {movies.map((movie) => (
          <motion.div key={movie.id} className="snap-start">
            <MovieCard movie={movie} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
