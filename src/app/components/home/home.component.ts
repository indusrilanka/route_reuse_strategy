import { Component, OnInit } from '@angular/core';

import { FetchBackend } from '@angular/common/http';
import { OrderService } from '../../services/order.service';
import { ReusePolicyService } from '../../core/reuse-policy.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  useReuseStrategy = true;

  constructor(public orderService: OrderService,private reusePolicyService: ReusePolicyService) {}

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders() {
    this.orderService.fetchOrderCount();
  }

  toggleReuseStrategy() {
    this.useReuseStrategy = !this.useReuseStrategy;
    this.reusePolicyService.setReuseEnabled(this.useReuseStrategy);
    // Optionally, emit an event or update a shared service for app-wide effect
  }
}
