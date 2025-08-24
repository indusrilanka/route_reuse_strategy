import { Injectable, signal } from '@angular/core';

export interface Customer {
  name: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class CustomerService {
  private _customers = signal<Customer[]>([]);

  get customers() {
    return this._customers();
  }

  fetchCustomers() {
    // Generate 100 fake customers
    const fakeCustomers: Customer[] = Array.from({ length: 100 }, (_, i) => ({
      name: `Customer ${i + 1}`,
      email: `customer${i + 1}@example.com`
    }));
    this._customers.set(fakeCustomers);
  }
}
