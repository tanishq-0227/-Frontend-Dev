class Cart {
  constructor() {
    this.items = [];
    this.discountPercent = 0;
  }

  addItem(name, price, quantity = 1) {
    const existing = this.items.find(item => item.name === name);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ name, price, quantity });
    }
  }

  getTotal() {
    const subtotal = this.items.reduce((total, item) => total + item.price * item.quantity, 0);
    if (!this.discountPercent) return Number(subtotal.toFixed(2));
    const factor = 1 - this.discountPercent / 100;
    return Number((subtotal * factor).toFixed(2));
  }

  applyCoupon(code) {
    const couponRegex = /^(SAVE|DISC)(\d{1,2})$/;
    const match = code.toUpperCase().match(couponRegex);
    if (!match) {
      this.discountPercent = 0;
      return { valid: false, message: "Invalid coupon." };
    }
    const percent = Number(match[2]);
    this.discountPercent = percent;
    return { valid: true, message: `Coupon applied: ${percent}% off` };
  }
}

const cart = new Cart();

const cartForm = document.getElementById("cart-form");
const itemNameInput = document.getElementById("item-name");
const itemPriceInput = document.getElementById("item-price");
const itemQuantityInput = document.getElementById("item-quantity");
const couponInput = document.getElementById("coupon-code");
const couponButton = document.getElementById("apply-coupon");
const cartTotalElement = document.getElementById("cart-total");
const couponMessageElement = document.getElementById("coupon-message");

const renderCartTotal = () => {
  if (!cartTotalElement) return;
  cartTotalElement.textContent = cart.getTotal().toFixed(2);
};

if (cartForm) {
  cartForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = itemNameInput.value.trim();
    const price = Number(itemPriceInput.value.trim());
    const quantity = Number(itemQuantityInput.value.trim()) || 1;
    if (!name || !price) return;
    cart.addItem(name, price, quantity);
    renderCartTotal();
    itemNameInput.value = "";
    itemPriceInput.value = "";
    itemQuantityInput.value = "";
  });
}

if (couponButton) {
  couponButton.addEventListener("click", () => {
    const code = couponInput.value.trim();
    const result = cart.applyCoupon(code);
    if (couponMessageElement) {
      couponMessageElement.textContent = result.message;
    }
    renderCartTotal();
  });
}

renderCartTotal();
