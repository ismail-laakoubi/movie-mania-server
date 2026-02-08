import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { LogOut, Search, User as UserIcon, Clapperboard } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function NavBar() {
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (location === "/auth") return null;

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 py-4",
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-gradient-to-b from-black/80 to-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <Clapperboard className="w-8 h-8 text-primary transition-transform group-hover:rotate-12" />
          <span className="text-2xl font-bold tracking-tighter text-white">
            Stream<span className="text-primary">Cine</span>
          </span>
        </Link>

        {user && (
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/80">
              <Link href="/" className="hover:text-white transition-colors cursor-pointer">Home</Link>
              <Link href="/" className="hover:text-white transition-colors cursor-pointer">Movies</Link>
              <Link href="/" className="hover:text-white transition-colors cursor-pointer">Series</Link>
              <Link href="/" className="hover:text-white transition-colors cursor-pointer">My List</Link>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="text-white hover:text-white hover:bg-white/10">
                <Search className="w-5 h-5" />
              </Button>
              
              <div className="h-8 w-[1px] bg-white/20 mx-1" />

              <div className="flex items-center gap-3 pl-1">
                <span className="text-sm font-medium hidden sm:block">{user.username}</span>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => logout()}
                  className="text-white hover:text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
