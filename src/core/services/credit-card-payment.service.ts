import { Injectable } from '@angular/core';
import { PaymentMethod } from '../models/payment-method.model';

@Injectable({ providedIn: 'root' })
export class CreditCardPaymentService implements PaymentMethod {
  name = 'Credit Card';
  pay(amount: number): string {
    return `Connecting to bank... Verifying 3D Secure... $${amount} charged securely.`;
  }
}
