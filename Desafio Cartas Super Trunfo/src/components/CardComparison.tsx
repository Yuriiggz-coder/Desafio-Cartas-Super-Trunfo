import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CountryCard, ComparisonResult } from "@/types/card";
import { GameCard } from "./GameCard";
import { Trophy, Swords } from "lucide-react";

interface CardComparisonProps {
  cards: CountryCard[];
  onCompare: (results: ComparisonResult[]) => void;
  comparisonResults: ComparisonResult[] | null;
}

export function CardComparison({ cards, onCompare, comparisonResults }: CardComparisonProps) {
  if (cards.length < 2) {
    return (
      <Card className="bg-gradient-card border-border shadow-card">
        <CardContent className="flex items-center justify-center py-12">
          <p className="text-muted-foreground text-center">
            Cadastre pelo menos 2 cartas para compará-las
          </p>
        </CardContent>
      </Card>
    );
  }

  const compareCards = () => {
    const [card1, card2] = cards;
    
    const results: ComparisonResult[] = [
      {
        attribute: 'População',
        card1Value: card1.population,
        card2Value: card2.population,
        winner: card1.population > card2.population ? 1 : 2
      },
      {
        attribute: 'Área',
        card1Value: card1.area,
        card2Value: card2.area,
        winner: card1.area > card2.area ? 1 : 2
      },
      {
        attribute: 'PIB',
        card1Value: card1.gdp,
        card2Value: card2.gdp,
        winner: card1.gdp > card2.gdp ? 1 : 2
      },
      {
        attribute: 'Pontos Turísticos',
        card1Value: card1.touristSpots,
        card2Value: card2.touristSpots,
        winner: card1.touristSpots > card2.touristSpots ? 1 : 2
      },
      {
        attribute: 'Densidade Populacional',
        card1Value: card1.populationDensity,
        card2Value: card2.populationDensity,
        winner: card1.populationDensity < card2.populationDensity ? 1 : 2 // Menor densidade vence
      },
      {
        attribute: 'PIB per Capita',
        card1Value: card1.gdpPerCapita,
        card2Value: card2.gdpPerCapita,
        winner: card1.gdpPerCapita > card2.gdpPerCapita ? 1 : 2
      },
      {
        attribute: 'Super Poder',
        card1Value: card1.superPower,
        card2Value: card2.superPower,
        winner: card1.superPower > card2.superPower ? 1 : 2
      }
    ];

    onCompare(results);
  };

  const getWinner = () => {
    if (!comparisonResults) return null;
    
    const card1Wins = comparisonResults.filter(r => r.winner === 1).length;
    const card2Wins = comparisonResults.filter(r => r.winner === 2).length;
    
    if (card1Wins > card2Wins) return { card: cards[0], index: 0 };
    if (card2Wins > card1Wins) return { card: cards[1], index: 1 };
    return null; // Empate
  };

  const winner = getWinner();

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-card border-border shadow-card">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl bg-gradient-primary bg-clip-text text-transparent flex items-center justify-center gap-2">
            <Swords className="w-6 h-6" />
            Comparação de Cartas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={compareCards}
            className="w-full bg-gradient-ruby hover:shadow-glow transition-all duration-300 transform hover:scale-105"
          >
            Comparar Cartas
          </Button>
        </CardContent>
      </Card>

      {/* Cards lado a lado */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GameCard 
          card={cards[0]} 
          isWinner={winner?.index === 0}
        />
        <GameCard 
          card={cards[1]} 
          isWinner={winner?.index === 1}
        />
      </div>

      {/* Resultados da comparação */}
      {comparisonResults && (
        <Card className="bg-gradient-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="text-xl text-foreground flex items-center justify-center gap-2">
              <Trophy className="w-5 h-5 text-game-gold" />
              Resultados da Comparação
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {comparisonResults.map((result, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-secondary/50 rounded-lg">
                  <span className="font-medium text-foreground">{result.attribute}</span>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">
                      {cards[0].name}: {result.card1Value.toLocaleString('pt-BR')} vs {cards[1].name}: {result.card2Value.toLocaleString('pt-BR')}
                    </div>
                    <div className={`font-semibold ${result.winner === 1 ? 'text-game-emerald' : 'text-game-sapphire'}`}>
                      Vencedor: {result.winner === 1 ? cards[0].name : cards[1].name}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {winner && (
              <div className="mt-6 p-4 bg-gradient-gold rounded-lg text-center">
                <h3 className="text-xl font-bold text-game-gold-foreground mb-2">
                  🏆 Vencedor Geral: {winner.card.name}
                </h3>
                <p className="text-game-gold-foreground/80">
                  Código: {winner.card.code}
                </p>
              </div>
            )}
            
            {!winner && comparisonResults.length > 0 && (
              <div className="mt-6 p-4 bg-gradient-primary rounded-lg text-center">
                <h3 className="text-xl font-bold text-primary-foreground">
                  🤝 Empate!
                </h3>
                <p className="text-primary-foreground/80">
                  As cartas estão equilibradas
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}