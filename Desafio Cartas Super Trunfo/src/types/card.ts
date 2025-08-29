export interface CountryCard {
  id: string;
  code: string;
  name: string;
  state: string;
  population: number;
  area: number;
  gdp: number;
  touristSpots: number;
  // Calculated attributes
  populationDensity: number;
  gdpPerCapita: number;
  superPower: number;
}

export type ComparisonResult = {
  attribute: string;
  card1Value: number;
  card2Value: number;
  winner: 1 | 2;
};