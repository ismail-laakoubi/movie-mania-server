import { useRoute } from "wouter";
import { useMovie } from "@/hooks/use-movies";
import { Button } from "@/components/ui/button";
import { Play, Plus, ThumbsUp, Volume2, ArrowLeft, Star, Clock, Calendar } from "lucide-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function MovieDetails() {
  const [, params] = useRoute("/movies/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: movie, isLoading } = useMovie(id);

  if (isLoading) return <DetailsSkeleton />;
  if (!movie) return <div className="text-center text-white pt-20">Movie not found</div>;

  return (
    <div className="min-h-screen bg-background text-white">
      {/* Backdrop */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
        <div className="absolute inset-0 bg-black/30 z-10" />
        <img 
          src={movie.posterUrl} 
          alt={movie.title}
          className="w-full h-full object-cover blur-sm scale-110"
        />
        
        <Link href="/">
          <Button 
            variant="ghost" 
            className="absolute top-24 left-4 z-50 text-white hover:bg-white/10"
          >
            <ArrowLeft className="mr-2 h-6 w-6" /> Back to Browse
          </Button>
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-32 relative z-20">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster Card */}
          <div className="flex-shrink-0 w-64 md:w-80 rounded-xl overflow-hidden shadow-2xl border-4 border-zinc-800">
            <img src={movie.posterUrl} alt={movie.title} className="w-full h-auto" />
          </div>

          {/* Info */}
          <div className="flex-1 pt-8 md:pt-32">
            <h1 className="text-5xl font-extrabold mb-4">{movie.title}</h1>
            
            <div className="flex items-center gap-6 text-zinc-300 mb-8">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{movie.year}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{movie.duration} min</span>
              </div>
              <div className="flex items-center gap-2 text-yellow-400">
                <Star className="w-4 h-4 fill-current" />
                <span>{movie.rating}</span>
              </div>
              <span className="px-2 py-0.5 border border-zinc-600 rounded text-xs uppercase tracking-wider">
                {movie.genre.split(',')[0]}
              </span>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <Button size="lg" className="h-12 px-8 font-bold text-lg gap-2 bg-primary hover:bg-primary/90 text-white">
                <Play className="fill-white w-5 h-5" /> Play
              </Button>
              <Button size="lg" variant="secondary" className="h-12 w-12 rounded-full p-0 border border-zinc-600 bg-transparent hover:bg-white/10">
                <Plus className="w-6 h-6" />
              </Button>
              <Button size="lg" variant="secondary" className="h-12 w-12 rounded-full p-0 border border-zinc-600 bg-transparent hover:bg-white/10">
                <ThumbsUp className="w-6 h-6" />
              </Button>
            </div>

            <div className="space-y-6 max-w-3xl">
              <div>
                <h3 className="text-zinc-400 font-semibold mb-2">Plot Summary</h3>
                <p className="text-lg leading-relaxed text-zinc-100">
                  {movie.description}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-zinc-500 block mb-1">Genre</span>
                  <span className="text-zinc-300">{movie.genre}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block mb-1">Maturity Rating</span>
                  <span className="text-zinc-300 px-2 py-1 bg-zinc-800 rounded inline-block">
                    {movie.rating}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <Skeleton className="h-[60vh] w-full bg-zinc-900" />
      <div className="max-w-6xl mx-auto px-6 -mt-32 relative z-20 flex gap-8">
        <Skeleton className="w-64 h-96 rounded-xl bg-zinc-800 flex-shrink-0" />
        <div className="flex-1 pt-32 space-y-4">
          <Skeleton className="h-12 w-3/4 bg-zinc-800" />
          <Skeleton className="h-6 w-1/2 bg-zinc-800" />
          <Skeleton className="h-32 w-full bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}
