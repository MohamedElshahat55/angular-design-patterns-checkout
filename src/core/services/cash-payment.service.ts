import { Injectable } from '@angular/core';
import { PaymentMethod } from '../models/payment-method.model';

@Injectable({ providedIn: 'root' })
export class CashPaymentService implements PaymentMethod {
  name = 'Cash on Delivery';

  pay(amount: number): string {
    return `Order confirmed for $${amount}. Logistics notified to collect cash.`;
  }
}
