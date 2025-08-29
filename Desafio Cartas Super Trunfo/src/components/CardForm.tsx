import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CountryCard } from "@/types/card";
import { toast } from "sonner";

interface CardFormProps {
  onAddCard: (card: CountryCard) => void;
  cardCount: number;
}

const STATES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

export function CardForm({ onAddCard, cardCount }: CardFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    state: 'A',
    city: '01',
    population: '',
    area: '',
    gdp: '',
    touristSpots: ''
  });

  const calculateDerivedAttributes = (
    population: number,
    area: number,
    gdp: number,
    touristSpots: number
  ) => {
    const populationDensity = area > 0 ? population / area : 0;
    const gdpPerCapita = population > 0 ? gdp / population : 0;
    
    // Super Power: soma de todos atributos com densidade populacional invertida
    const superPower = population + area + gdp + touristSpots + gdpPerCapita + (populationDensity > 0 ? 1 / populationDensity : 0);
    
    return {
      populationDensity,
      gdpPerCapita,
      superPower
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const population = parseInt(formData.population);
    const area = parseFloat(formData.area);
    const gdp = parseFloat(formData.gdp);
    const touristSpots = parseInt(formData.touristSpots);

    if (!population || !area || !gdp || !touristSpots) {
      toast.error("Por favor, preencha todos os campos corretamente");
      return;
    }

    const derived = calculateDerivedAttributes(population, area, gdp, touristSpots);
    
    const newCard: CountryCard = {
      id: `${Date.now()}`,
      code: `${formData.state}${formData.city}`,
      name: formData.name,
      state: formData.state,
      population,
      area,
      gdp,
      touristSpots,
      ...derived
    };

    onAddCard(newCard);
    
    // Reset form
    setFormData({
      name: '',
      state: 'A',
      city: '01',
      population: '',
      area: '',
      gdp: '',
      touristSpots: ''
    });

    toast.success(`Carta ${newCard.code} cadastrada com sucesso!`);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="bg-gradient-card border-border shadow-card">
      <CardHeader>
        <CardTitle className="text-2xl bg-gradient-primary bg-clip-text text-transparent">
          Cadastrar Nova Carta
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome da Cidade</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="São Paulo"
                required
                className="bg-secondary border-border focus:ring-primary"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <Label htmlFor="state">Estado</Label>
                <select
                  id="state"
                  value={formData.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-md focus:ring-2 focus:ring-primary text-foreground"
                >
                  {STATES.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="city">Cidade</Label>
                <select
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-md focus:ring-2 focus:ring-primary text-foreground"
                >
                  <option value="01">01</option>
                  <option value="02">02</option>
                  <option value="03">03</option>
                  <option value="04">04</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="population">População</Label>
              <Input
                id="population"
                type="number"
                value={formData.population}
                onChange={(e) => handleInputChange('population', e.target.value)}
                placeholder="12000000"
                required
                className="bg-secondary border-border focus:ring-primary"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="area">Área (km²)</Label>
              <Input
                id="area"
                type="number"
                step="0.01"
                value={formData.area}
                onChange={(e) => handleInputChange('area', e.target.value)}
                placeholder="1521.11"
                required
                className="bg-secondary border-border focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="gdp">PIB (bilhões)</Label>
              <Input
                id="gdp"
                type="number"
                step="0.01"
                value={formData.gdp}
                onChange={(e) => handleInputChange('gdp', e.target.value)}
                placeholder="699.28"
                required
                className="bg-secondary border-border focus:ring-primary"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="touristSpots">Pontos Turísticos</Label>
              <Input
                id="touristSpots"
                type="number"
                value={formData.touristSpots}
                onChange={(e) => handleInputChange('touristSpots', e.target.value)}
                placeholder="15"
                required
                className="bg-secondary border-border focus:ring-primary"
              />
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300 transform hover:scale-105"
            disabled={cardCount >= 2}
          >
            {cardCount >= 2 ? 'Máximo de 2 cartas atingido' : 'Cadastrar Carta'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}