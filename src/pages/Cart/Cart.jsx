import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { restaurant } from '../../config/restaurant';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import './Cart.css';

export default function Cart() {
  const cart = useCart();
  const toast = useToast();
  const [customerName, setCustomerName] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState('');

  const handleWhatsAppOrder = event => {
    event.preventDefault();
    if (cart.items.length === 0) {
      toast.info('Add at least one item before ordering');
      return;
    }
    if (!customerName.trim() || !deliveryLocation.trim()) {
      toast.info('Please enter your name and delivery location');
      return;
    }

    const itemLines = cart.items.flatMap((item, index) => [
      `${index + 1}. ${item.name}`,
      `Quantity: ${item.quantity}`,
      `Unit Price: $${item.price.toFixed(2)}`,
      `Subtotal: $${(item.price * item.quantity).toFixed(2)}`,
    ]);
    const message = [
      "MOTHER'S KITCHEN — NEW ORDER",
      '',
      "Hello Mother's Kitchen!",
      '',
      'I would like to place an order.',
      '',
      'CUSTOMER DETAILS',
      `Name: ${customerName.trim()}`,
      `Delivery Location: ${deliveryLocation.trim()}`,
      '',
      'ORDER DETAILS',
      '',
      ...itemLines,
      '',
      '---',
      '',
      `TOTAL: $${cart.subtotal.toFixed(2)}`,
      '',
      'Please confirm my order.',
      '',
      'Thank you!',
    ].join('\n');

    const url = `https://wa.me/${restaurant.whatsappInternational}?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) toast.info('Please allow pop-ups to continue on WhatsApp');
  };

  return (
    <section className="customer-page cart-page">
      <header className="customer-page-heading">
        <span className="customer-eyebrow">Ready to order?</span>
        <h1>Your cart</h1>
        <p>Review your meals and add your delivery details to continue on WhatsApp.</p>
      </header>

      {cart.items.length === 0 ? (
        <div className="cart-empty">
          <ShoppingBag size={42} />
          <h2>Your cart is empty</h2>
          <p>Add some delicious meals to get started!</p>
          <Link className="btn-primary" to="/menu">Explore the menu</Link>
        </div>
      ) : (
        <div className="cart-page-layout">
          <section className="cart-page-items" aria-label="Items in your cart">
            {cart.items.map(item => (
              <article className="cart-page-item" key={`${item.type || 'food'}-${item.id}`}>
                <img
                  src={item.image || '/logo.png'}
                  alt={item.name}
                  onError={event => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = '/logo.png';
                  }}
                />
                <div className="cart-page-item-info">
                  <h2>{item.name}</h2>
                  <p>${item.price.toFixed(2)} each</p>
                  <div className="cart-page-item-controls">
                    <button
                      type="button"
                      onClick={() => cart.decrement(item.id)}
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      <Minus size={15} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => cart.increment(item.id)}
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>
                <strong className="cart-page-item-total">${(item.price * item.quantity).toFixed(2)}</strong>
                <button
                  type="button"
                  className="cart-page-remove"
                  onClick={() => {
                    cart.removeItem(item.id);
                    toast.info('Item removed');
                  }}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </article>
            ))}
            <Link className="cart-continue-shopping" to="/menu">Continue shopping</Link>
          </section>

          <aside className="cart-checkout-card">
            <h2>Order summary</h2>
            <div className="cart-page-subtotal">
              <span>Subtotal</span>
              <strong>${cart.subtotal.toFixed(2)}</strong>
            </div>
            <p className="cart-page-checkout-note">
              Delivery details and order confirmation will be sent directly to Mother's Kitchen.
            </p>
            <form className="cart-page-form" onSubmit={handleWhatsAppOrder}>
              <label>
                Your name
                <input
                  name="customerName"
                  autoComplete="name"
                  value={customerName}
                  onChange={event => setCustomerName(event.target.value)}
                  placeholder="Enter your name"
                  required
                />
              </label>
              <label>
                Delivery location
                <input
                  name="deliveryLocation"
                  autoComplete="street-address"
                  value={deliveryLocation}
                  onChange={event => setDeliveryLocation(event.target.value)}
                  placeholder="Enter your delivery location"
                  required
                />
              </label>
              <button
                className="cart-page-submit"
                type="submit"
                disabled={!customerName.trim() || !deliveryLocation.trim()}
              >
                Continue to WhatsApp · ${cart.subtotal.toFixed(2)}
              </button>
              <p>Press Send in WhatsApp to submit your order.</p>
            </form>
          </aside>
        </div>
      )}
    </section>
  );
}
