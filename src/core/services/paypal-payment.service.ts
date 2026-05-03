import { Injectable,inject } from '@angular/core';
import { PaymentMethod } from '../models/payment-method.model';
import { InstantPaymentStrategy } from '../strategies/instant-payment.strategy';

@Injectable({ providedIn: 'root' })
export class PaypalPaymentService implements PaymentMethod {
  private strategy = inject(InstantPaymentStrategy);
  name = 'PayPal';

  pay(amount: number): string {
    return this.strategy.processPayment(amount);
  }
}
