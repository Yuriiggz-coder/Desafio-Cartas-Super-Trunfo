import { useState } from "react";
import { CountryCard, ComparisonResult } from "@/types/card";
import { CardForm } from "@/components/CardForm";
import { GameCard } from "@/components/GameCard";
import { CardComparison } from "@/components/CardComparison";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Gamepad2, Plus, Swords } from "lucide-react";

const Index = () => {
  const [cards, setCards] = useState<CountryCard[]>([]);
  const [comparisonResults, setComparisonResults] = useState<ComparisonResult[] | null>(null);

  const handleAddCard = (card: CountryCard) => {
    setCards(prev => [...prev, card]);
    setComparisonResults(null); // Reset comparison when new card is added
  };

  const handleCompare = (results: ComparisonResult[]) => {
    setComparisonResults(results);
  };

  return (
    <div className="min-h-screen bg-gradient-bg">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4 flex items-center justify-center gap-3">
            <Gamepad2 className="w-10 h-10 text-primary" />
            Super Trunfo - Países
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Compare os atributos das cidades e descubra qual é a mais poderosa!
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <Badge variant="secondary" className="bg-secondary">
              Cartas cadastradas: {cards.length}/2
            </Badge>
            {cards.length === 2 && (
              <Badge className="bg-game-emerald text-game-emerald-foreground">
                Pronto para comparar!
              </Badge>
            )}
          </div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="cadastro" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-secondary">
            <TabsTrigger value="cadastro" className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Cadastrar
            </TabsTrigger>
            <TabsTrigger value="cartas" disabled={cards.length === 0}>
              Visualizar
            </TabsTrigger>
            <TabsTrigger value="comparar" disabled={cards.length < 2} className="flex items-center gap-2">
              <Swords className="w-4 h-4" />
              Comparar
            </TabsTrigger>
          </TabsList>

          <TabsContent value="cadastro" className="space-y-6">
            <CardForm onAddCard={handleAddCard} cardCount={cards.length} />
            
            {cards.length > 0 && (
              <Card className="bg-gradient-card border-border shadow-card">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Cartas Cadastradas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {cards.map((card) => (
                      <GameCard key={card.id} card={card} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="cartas" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {cards.map((card) => (
                <GameCard key={card.id} card={card} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="comparar">
            <CardComparison 
              cards={cards} 
              onCompare={handleCompare}
              comparisonResults={comparisonResults}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
