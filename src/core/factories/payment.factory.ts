import { inject, Injectable, Injector } from '@angular/core';
import { PaymentMethod } from '../models/payment-method.model';
import { CreditCardPaymentService } from '../services/credit-card-payment.service';
import { PaypalPaymentService } from '../services/paypal-payment.service';
import { CashPaymentService } from '../services/cash-payment.service';

@Injectable({ providedIn: 'root' })
export class PaymentFactory {
  private injector = inject(Injector);

  create(type: string): PaymentMethod {
    switch (type) {
      case 'cc':
        return this.injector.get(CreditCardPaymentService);
      case 'paypal':
        return this.injector.get(PaypalPaymentService);
      case 'cash':
        return this.injector.get(CashPaymentService);
      default:
        throw new Error(`Unsupported payment method: ${type}`);
    }
  }
}
