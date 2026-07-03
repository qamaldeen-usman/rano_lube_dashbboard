import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface InventoryItem {
  id: number;
  name: string;
  category: 'TUKANA (Petrol)' | 'SUBRA (Diesel)';
  stationLocation: string;
  quantityInLiters: number;
  threshold: number;
  pricePerLiter: number;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'http://localhost:3000/inventory';

  constructor(private http: HttpClient) {}

  getInventory(): Observable<InventoryItem[]> {
    return this.http.get<InventoryItem[]>(this.apiUrl).pipe(
      map(response => response)
    ); // <--- Added the missing semicolon
  }
}
