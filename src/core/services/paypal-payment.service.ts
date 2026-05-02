import { Injectable } from '@angular/core';
import { PaymentMethod } from '../models/payment-method.model';

@Injectable({ providedIn: 'root' })
export class PaypalPaymentService implements PaymentMethod {
  name = 'PayPal';

  pay(amount: number): string {
    return `Validating API token... $${amount} transferred instantly.`;
  }
}
