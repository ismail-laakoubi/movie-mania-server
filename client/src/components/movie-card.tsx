import { Link } from "wouter";
import { type Movie } from "@shared/schema";
import { motion } from "framer-motion";
import { Star, PlayCircle } from "lucide-react";

export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link href={`/movies/${movie.id}`}>
      <motion.div 
        className="group relative flex-shrink-0 w-[160px] md:w-[220px] aspect-[2/3] rounded-xl overflow-hidden cursor-pointer bg-card"
        whileHover={{ scale: 1.05, y: -5 }}
        transition={{ duration: 0.3 }}
      >
        <img 
          src={movie.posterUrl} 
          alt={movie.title}
          className="w-full h-full object-cover transition-all duration-500 group-hover:opacity-40"
        />
        
        <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black via-black/50 to-transparent">
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-white font-bold text-lg leading-tight mb-1">{movie.title}</h3>
            
            <div className="flex items-center justify-between text-xs text-white/80 mb-3">
              <span>{movie.year}</span>
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="w-3 h-3 fill-current" />
                <span className="font-bold">{movie.rating}</span>
              </div>
              <span className="border border-white/30 px-1 rounded">{movie.duration}m</span>
            </div>

            <div className="flex items-center gap-2 text-primary font-semibold text-sm">
              <PlayCircle className="w-5 h-5" />
              Watch Now
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
