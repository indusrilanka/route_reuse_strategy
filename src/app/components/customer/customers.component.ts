import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { Customer, CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-customers',
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css'],
  imports: [CommonModule]
})
export class CustomersComponent implements OnInit {
  searchTerm = '';

  constructor(public customerService: CustomerService) {}

  ngOnInit(): void {
    this.customerService.fetchCustomers();
  }

  get filteredCustomers(): Customer[] {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.customerService.customers;
    return this.customerService.customers.filter((c: Customer) => c.name.toLowerCase().includes(term));
  }
}
