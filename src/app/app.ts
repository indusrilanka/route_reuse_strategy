import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ReusePolicyService } from './core/reuse-policy.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('route_reuse_strategy');
  useReuseStrategy = true;

  /**
   *
   */
  constructor(private reusePolicyService: ReusePolicyService) {

    
  }

  toggleReuseStrategy() {
    this.useReuseStrategy = !this.useReuseStrategy;    
    // You can add logic here to update a shared service or trigger config change
    this.reusePolicyService.setReuseEnabled(this.useReuseStrategy);
   
  }
}
