

![Checkout App UI](./screenshot.png)

A modern, scalable Angular application demonstrating the **Factory** and **Strategy** design patterns in a realistic e-commerce checkout scenario. Built with Angular v21+ standalone components, Signals, and Clean Architecture principles.

## 🎯 The Purpose

In enterprise applications, tightly coupled `if/else` logic for varying business rules (like payment processing) becomes a maintenance nightmare. This project demonstrates how to decouple **creation** from **behavior** using standard gang-of-four design patterns.

### 🧩 Patterns Implemented

1. **Factory Pattern (The "Who")**
   - **Problem:** UI components shouldn't contain massive `switch` statements deciding which payment service to instantiate.
   - **Solution:** `PaymentFactory` dynamically resolves the correct `PaymentMethod` (Credit Card, PayPal, Apple Pay, Cash) at runtime using Angular's `Injector`.

2. **Strategy Pattern (The "How")**
   - **Problem:** Multiple payment methods might share the exact same underlying gateway/behavior (e.g., Credit Card and Apple Pay both use 3D Secure Verification), or behaviors might change independently of the service.
   - **Solution:** Extracted processing logic into `PaymentStrategy` classes (`SecureVerificationStrategy`, `InstantPaymentStrategy`). Services now compose these strategies rather than hardcoding logic.

## 🏗️ Architecture & Folder Structure
```text
    src/app/
    ├── core/
    │   ├── models/
    │   │   ├── payment-method.model.ts
    │   │   └── payment-strategy.model.ts
    │   ├── strategies/
    │   │   ├── instant-payment.strategy.ts
    │   │   ├── secure-verification.strategy.ts
    │   │   └── deferred-payment.strategy.ts
    │   ├── services/
    │   │   ├── credit-card-payment.service.ts
    │   │   ├── apple-pay.service.ts
    │   │   ├── paypal-payment.service.ts
    │   │   └── cash-payment.service.ts
    │   └── factories/
    │       └── payment.factory.ts
    └── features/
        └── checkout/
            └── checkout.component.ts
```        