import { Injectable } from '@angular/core';
import { PaymentStrategy } from '../models/payment-strategy.model';

@Injectable({ providedIn: 'root' })
export class InstantPaymentStrategy implements PaymentStrategy {
  processPayment(amount: number): string {
    return `Validating OAuth Token... $${amount} transferred instantly without secondary auth.`;
  }
}