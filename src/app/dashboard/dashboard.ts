import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DataService, InventoryItem } from '../data.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'], // <--- Changed styleUrl to styleUrls
})
export class Dashboard implements OnInit {
  inventory: InventoryItem[] = [];
  lowStockItems: InventoryItem[] = [];
  totalValue: number = 0;
  errorMessage: string | null = null;

  constructor(
    private dataService: DataService,
    private cdr: ChangeDetectorRef, // <--- Added this
  ) {}

  ngOnInit(): void {
    this.dataService.getInventory().subscribe({
      next: (data) => {
        console.log('✅ DATA RECEIVED FROM API:', data);
        if (data.length === 0) {
          this.errorMessage = 'Backend returned an empty array. Check your db.json file.';
        } else {
          this.inventory = data;
          this.calculateMetrics();
          this.errorMessage = null;
        }
        this.cdr.detectChanges(); // <--- Forces UI to update instantly
      },
      error: (err) => {
        console.error('❌ API FAILED!', err);
        this.errorMessage = 'Cannot connect to backend (Err: ' + err.status + '). Run json-server!';
        this.cdr.detectChanges();
      },
    });
  }

  calculateMetrics() {
    this.lowStockItems = this.inventory.filter((item) => item.quantityInLiters < item.threshold);
    this.totalValue = this.inventory.reduce((acc, item) => {
      return acc + item.quantityInLiters * item.pricePerLiter;
    }, 0);
  }
}
