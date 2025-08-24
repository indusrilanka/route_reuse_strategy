import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { CustomersComponent } from './components/customer/customers.component';

export const routes: Routes = [
	{ path: '', data : { reuse: true }, component: HomeComponent },
    { path: 'home', data : { reuse: true }, component: HomeComponent },   
	{ path: 'about',data : { reuse: true }, component: AboutComponent },  
	{ path: 'customers',data : { reuse: true }, component: CustomersComponent },
   
];
