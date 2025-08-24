import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private _orderCount = signal(0);
  private _previousOrderCount = signal(0);

  get orderCount() {
    return this._orderCount();
  }

  get previousOrderCount() {
    return this._previousOrderCount();
  }

  // Simulate fetching new order count
  fetchOrderCount() {
    const newCount = this._orderCount() + Math.floor(Math.random() * 5 + 1);
    if (newCount >= this._previousOrderCount()) {
      this._previousOrderCount.set(this._orderCount());
      this._orderCount.set(newCount);
    }
  }
}
