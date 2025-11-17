import { renderCheckoutHeader } from "./checkout/checkOutHeader.js";
import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import "../data/cart-oop.js";

renderCheckoutHeader();
renderPaymentSummary();
renderOrderSummary();
