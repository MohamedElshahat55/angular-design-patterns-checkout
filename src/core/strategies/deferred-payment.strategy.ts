import { Injectable } from '@angular/core';
import { PaymentStrategy } from '../models/payment-strategy.model';

@Injectable({ providedIn: 'root' })
export class DeferredPaymentStrategy implements PaymentStrategy {
  processPayment(amount: number): string {
    return `Order confirmed for $${amount}. Triggered warehouse logistics to collect cash.`;
  }
}