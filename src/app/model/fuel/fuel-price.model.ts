export type FuelCode = 'Pb95' | 'Pb98' | 'Diesel';

export interface FuelPrice {
  fuel: FuelCode;
  label: string;          // np. "Benzyna 95"
  netPerLiter: number;    // bez VAT
  grossPerLiter: number;  // z VAT - to widzi kierowca
}

export interface FuelAnnouncement {
  kind: 'maximum';        // cena maksymalna, nie średnia rynkowa
  validFrom: string;      // "2026-11-17"
  publishedOn: string;
  sourceUrl: string;      // PDF w Monitorze Polskim
  prices: FuelPrice[];
  isStale?: boolean;      // tylko w /current
}
