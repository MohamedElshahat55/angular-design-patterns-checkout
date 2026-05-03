import { Injectable, inject } from '@angular/core';
import { PaymentMethod } from '../models/payment-method.model';
import { SecureVerificationStrategy } from '../strategies/secure-verification.strategy';

@Injectable({ providedIn: 'root' })
export class CreditCardPaymentService implements PaymentMethod {
  private strategy = inject(SecureVerificationStrategy);
  
  name = 'Credit Card';

  pay(amount: number): string {
    return this.strategy.processPayment(amount);
  }
}
