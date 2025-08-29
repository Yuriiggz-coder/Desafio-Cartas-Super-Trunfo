import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CountryCard } from "@/types/card";

interface GameCardProps {
  card: CountryCard;
  className?: string;
  isWinner?: boolean;
}

export function GameCard({ card, className = "", isWinner = false }: GameCardProps) {
  const formatNumber = (num: number, decimals = 2) => {
    return num.toLocaleString('pt-BR', { 
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals 
    });
  };

  const attributes = [
    { label: 'População', value: card.population, unit: 'hab', color: 'text-game-emerald' },
    { label: 'Área', value: card.area, unit: 'km²', color: 'text-game-sapphire' },
    { label: 'PIB', value: card.gdp, unit: 'bilhões', color: 'text-game-gold' },
    { label: 'Pontos Turísticos', value: card.touristSpots, unit: '', color: 'text-game-ruby' },
    { label: 'Densidade Pop.', value: card.populationDensity, unit: 'hab/km²', color: 'text-accent' },
    { label: 'PIB per Capita', value: card.gdpPerCapita, unit: '', color: 'text-primary' },
  ];

  return (
    <Card className={`
      bg-gradient-card border-border shadow-card transition-all duration-300 
      ${isWinner ? 'ring-2 ring-game-gold shadow-gold-glow' : ''}
      hover:shadow-glow hover:scale-105 transform
      ${className}
    `}>
      <CardHeader className="text-center pb-3">
        <div className="space-y-1">
          <div className="text-sm text-muted-foreground font-mono">
            Código: {card.code}
          </div>
          <h3 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            {card.name}
          </h3>
          <div className="text-sm text-muted-foreground">
            Estado {card.state}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {attributes.map((attr, index) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">{attr.label}:</span>
            <span className={`font-semibold ${attr.color}`}>
              {attr.label.includes('População') && typeof attr.value === 'number' 
                ? attr.value.toLocaleString('pt-BR')
                : formatNumber(attr.value)}
              {attr.unit && ` ${attr.unit}`}
            </span>
          </div>
        ))}
        
        <div className="border-t border-border pt-3 mt-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-foreground">Super Poder:</span>
            <span className="font-bold text-lg bg-gradient-gold bg-clip-text text-transparent">
              {formatNumber(card.superPower)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}