import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { FuelAnnouncement } from '../../model/fuel/fuel-price.model';

@Injectable({ providedIn: 'root' })
export class FuelPriceService {
  private readonly baseUrl = `${environment.urlAddress}/fuel-prices`;

  constructor(private http: HttpClient) {}

  getCurrent(): Observable<FuelAnnouncement> {
    return this.http.get<FuelAnnouncement>(`${this.baseUrl}/current`);
  }

  /** Ostatnie obwieszczenia, od najnowszego. */
  getHistory(count = 30): Observable<FuelAnnouncement[]> {
    return this.http.get<FuelAnnouncement[]>(`${this.baseUrl}/history`, { params: { count } });
  }
}
