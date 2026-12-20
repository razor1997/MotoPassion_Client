import { Component, OnInit } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import localePl from '@angular/common/locales/pl';
import { catchError, forkJoin, of } from 'rxjs';
import {FuelAnnouncement, FuelCode, FuelPrice} from '../../../model/fuel/fuel-price.model';
import {FuelPriceService} from '../../../services/fuel/fuel-price.service.service';

// Potrzebne do formatu "6,02" w pipe 'number'. Można przenieść do main.ts / app.config.ts.
registerLocaleData(localePl);

interface FuelCard {
  price: FuelPrice;
  delta: number | null; // zmiana brutto względem poprzedniego obwieszczenia
}

@Component({
  selector: 'app-fuel-prices',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fuel-prices.component.html',
  styleUrl: './fuel-prices.component.css'
})
export class FuelPricesComponent implements OnInit {
  loading = true;
  error: string | null = null;
  current: FuelAnnouncement | null = null;
  cards: FuelCard[] = [];

  constructor(private fuelService: FuelPriceService) {}

  ngOnInit(): void {
    forkJoin({
      current: this.fuelService.getCurrent(),
      // historia jest dodatkiem (zmiana ceny) - jej błąd nie może zablokować widoku
      history: this.fuelService.getHistory(10).pipe(catchError(() => of([] as FuelAnnouncement[])))
    }).subscribe({
      next: ({ current, history }) => {
        this.current = current;
        // history jest od najnowszego; poprzednie = pierwsze starsze od obecnego
        const previous = history.find(a => a.validFrom < current.validFrom);
        this.cards = current.prices.map(price => ({ price, delta: this.delta(price, previous) }));
        this.loading = false;
      },
      error: (err: HttpErrorResponse) => {
        this.error = err.status === 503
          ? 'Ceny paliw nie zostały jeszcze pobrane. Spróbuj za chwilę.'
          : 'Nie udało się pobrać cen paliw.';
        this.loading = false;
      }
    });
  }

  trackByFuel(_: number, card: FuelCard): FuelCode {
    return card.price.fuel;
  }

  shortCode(fuel: FuelCode): string {
    return fuel === 'Diesel' ? 'ON' : fuel;
  }

  trend(delta: number | null): 'up' | 'down' | 'flat' | 'none' {
    if (delta === null) return 'none';
    return delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
  }

  deltaLabel(delta: number | null): string {
    if (delta === null) return '';
    if (delta === 0) return 'bez zmian';
    const value = Math.abs(delta).toFixed(2).replace('.', ',');
    return delta > 0 ? `▲ +${value} zł` : `▼ −${value} zł`;
  }

  private delta(price: FuelPrice, previous?: FuelAnnouncement): number | null {
    const before = previous?.prices.find(p => p.fuel === price.fuel);
    if (!before) return null;
    return Math.round((price.grossPerLiter - before.grossPerLiter) * 100) / 100;
  }
}
