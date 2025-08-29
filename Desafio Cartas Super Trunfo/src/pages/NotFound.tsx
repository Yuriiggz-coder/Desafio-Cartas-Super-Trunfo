import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, AlertTriangle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-bg flex items-center justify-center">
      <div className="text-center space-y-6 p-8">
        <div className="space-y-4">
          <AlertTriangle className="w-24 h-24 text-game-ruby mx-auto" />
          <h1 className="text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent">404</h1>
          <p className="text-xl text-muted-foreground">Oops! Página não encontrada</p>
          <p className="text-muted-foreground">
            A página que você está procurando não existe ou foi movida.
          </p>
        </div>
        
        <Button asChild className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
          <a href="/" className="flex items-center gap-2">
            <Home className="w-4 h-4" />
            Voltar ao Início
          </a>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
