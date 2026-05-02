import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PaymentFactory } from '../../core/factories/payment.factory';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="checkout-wrapper">
      <div class="checkout-card">
        <div class="header">
          <h2>Secure Checkout</h2>
          <p>Complete your purchase securely.</p>
        </div>
        
        <div class="form-group">
          <label for="amount">Amount ($)</label>
          <div class="input-wrapper">
            <span class="currency-symbol">$</span>
            <input 
              id="amount"
              type="number" 
              class="styled-input with-icon"
              [ngModel]="amount()" 
              (ngModelChange)="amount.set($event)" 
              placeholder="0.00"
              min="1"
            />
          </div>
        </div>

        <div class="form-group">
          <label for="method">Payment Method</label>
          <select 
            id="method"
            class="styled-select"
            [ngModel]="selectedMethod()" 
            (ngModelChange)="selectedMethod.set($event)"
          >
            <option value="cc">💳 Credit Card</option>
            <option value="paypal">🅿️ PayPal</option>
            <option value="cash">🚚 Cash on Delivery</option>
          </select>
        </div>

        <button class="pay-btn" (click)="onPayNow()" [disabled]="amount() <= 0">
          Pay {{ amount() > 0 ? '$' + amount() : 'Now' }}
        </button>

        @if (resultMessage()) {
          <div class="result-panel">
            <div class="result-icon">✅</div>
            <div class="result-content">
              <h4>Payment Successful</h4>
              <p><strong>Method:</strong> {{ usedMethodName() }}</p>
              <p class="status-text">{{ resultMessage() }}</p>
            </div>
          </div>
        }
      </div>
    </div>
  `,
})
export class CheckoutComponent {
  private paymentFactory = inject(PaymentFactory);

  amount = signal(0);
  selectedMethod = signal('cc');

  resultMessage = signal('');
  usedMethodName = signal('');

  onPayNow() {
    try {
      const paymentService = this.paymentFactory.create(this.selectedMethod());
      const result = paymentService.pay(this.amount());

      this.usedMethodName.set(paymentService.name);
      this.resultMessage.set(result);
    } catch (error: any) {
      this.resultMessage.set(error.message);
    }
  }
}
