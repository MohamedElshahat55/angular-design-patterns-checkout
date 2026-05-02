import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { CheckoutComponent } from './features/checkout/checkout.component';

@Component({
  selector: 'app-root',
  imports: [CheckoutComponent],
  template: `
    <app-checkout/>
  `,
})
export class App {}

bootstrapApplication(App);
