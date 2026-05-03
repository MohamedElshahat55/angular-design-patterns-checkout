import { Injectable } from '@angular/core';
import { PaymentStrategy } from '../models/payment-strategy.model';

@Injectable({ providedIn: 'root' })
export class SecureVerificationStrategy implements PaymentStrategy {
  processPayment(amount: number): string {
    // Imagine complex API calls to Stripe/Braintree here
    return `Verifying 3D Secure fingerprint... $${amount} charged securely via Banking Gateway.`;
  }
}