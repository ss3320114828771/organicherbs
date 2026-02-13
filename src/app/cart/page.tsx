"use client";

import Link from "next/link";
import { useState } from "react";
import { products, type CartItem, calculateTotal, formatPrice } from "@/lib/data";

export default function CartPage() {
  // Initial cart items (in real app, this would come from state/context)
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { productId: 1, quantity: 2 },
    { productId: 3, quantity: 1 },
    { productId: 5, quantity: 3 }
  ]);

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  // Get full product details for cart items
  const cartProducts = cartItems.map(item => {
    const product = products.find(p => p.id === item.productId);
    return {
      ...item,
      product: product!
    };
  }).filter(item => item.product); // Filter out any items with missing products

  const subtotal = calculateTotal(cartItems);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const discount = promoApplied ? subtotal * 0.1 : 0; // 10% discount
  const total = subtotal + shipping - discount;

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(prev =>
      prev.map(item =>
        item.productId === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeItem = (productId: number) => {
    setCartItems(prev => prev.filter(item => item.productId !== productId));
  };

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === "organic10") {
      setPromoApplied(true);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="multicolor-text">Shopping Cart</span>
        </h1>
        <p className="text-gray-400 text-center">
          {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in your cart
        </p>
      </div>

      {cartItems.length === 0 ? (
        // Empty Cart
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="glass-effect rounded-3xl p-12 text-center">
            <div className="text-8xl mb-6 animate-float">🛒</div>
            <h2 className="text-2xl font-bold text-white mb-4">Your cart is empty</h2>
            <p className="text-gray-400 mb-8">Looks like you haven't added anything to your cart yet</p>
            <Link
              href="/shop"
              className="group relative inline-block px-8 py-4 rounded-full overflow-hidden transition-all duration-500 hover:scale-110"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient" />
              <span className="relative text-white font-bold text-lg">
                Continue Shopping
              </span>
            </Link>
          </div>
        </div>
      ) : (
        // Cart with Items
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartProducts.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="glass-effect rounded-2xl p-4 transform transition-all duration-500 hover:scale-105 hover:rotate-1"
                >
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Product Image */}
                    <div className="sm:w-24 h-24 rounded-xl overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-1">
                            {product.name}
                          </h3>
                          <p className="text-sm text-gray-400 mb-2">{product.category}</p>
                          <p className="text-sm text-gray-400">
                            {formatPrice(product.price)} each
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold multicolor-text">
                            {formatPrice(product.price * quantity)}
                          </p>
                          <p className="text-xs text-gray-400">
                            {formatPrice(product.price)} × {quantity}
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-3">
                          <label className="text-sm text-gray-400">Qty:</label>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              className="w-8 h-8 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors duration-300"
                            >
                              -
                            </button>
                            <span className="w-8 text-center text-white">{quantity}</span>
                            <button
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              className="w-8 h-8 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors duration-300"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(product.id)}
                          className="text-sm text-red-400 hover:text-red-300 transition-colors duration-300 flex items-center space-x-1"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="glass-effect rounded-2xl p-6 sticky top-24">
                <h2 className="text-xl font-semibold text-white mb-4">Order Summary</h2>

                {/* Promo Code */}
                <div className="mb-6">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Promo code"
                      className="flex-1 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors duration-300"
                    />
                    <button
                      onClick={applyPromoCode}
                      disabled={promoApplied}
                      className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                        promoApplied
                          ? "bg-green-500/20 text-green-400 cursor-not-allowed"
                          : "bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:shadow-lg"
                      }`}
                    >
                      {promoApplied ? "Applied" : "Apply"}
                    </button>
                  </div>
                  {promoApplied && (
                    <p className="text-xs text-green-400 mt-2">✓ Promo code applied successfully!</p>
                  )}
                  <p className="text-xs text-gray-400 mt-2">Try "ORGANIC10" for 10% off</p>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Subtotal</span>
                    <span className="text-white">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Shipping</span>
                    {shipping === 0 ? (
                      <span className="text-green-400">Free</span>
                    ) : (
                      <span className="text-white">{formatPrice(shipping)}</span>
                    )}
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Discount (10%)</span>
                      <span className="text-green-400">-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="border-t border-white/10 pt-3">
                    <div className="flex justify-between">
                      <span className="text-white font-semibold">Total</span>
                      <span className="text-xl font-bold multicolor-text">
                        {formatPrice(total)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Including VAT
                    </p>
                  </div>
                </div>

                {/* Free Shipping Progress */}
                {subtotal < 50 && (
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Free shipping on orders over $50</span>
                      <span>${(50 - subtotal).toFixed(2)} more</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full transition-all duration-500"
                        style={{ width: `${(subtotal / 50) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Checkout Button */}
                <Link
                  href="/checkout"
                  className="block w-full group relative py-4 rounded-xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl text-center"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient" />
                  <span className="relative text-white font-bold text-lg flex items-center justify-center space-x-2">
                    <span>Proceed to Checkout</span>
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </Link>

                {/* Payment Methods */}
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-400 mb-2">We accept:</p>
                  <div className="flex justify-center space-x-2">
                    {["Visa", "Mastercard", "PayPal", "Apple Pay"].map((method) => (
                      <span
                        key={method}
                        className="px-2 py-1 text-xs rounded-md bg-white/5 text-gray-300"
                      >
                        {method}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Continue Shopping */}
                <div className="mt-4 text-center">
                  <Link
                    href="/shop"
                    className="inline-flex items-center space-x-2 text-sm text-gray-400 hover:text-white transition-colors duration-300 group"
                  >
                    <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span>Continue Shopping</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* You Might Also Like */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-white mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.slice(0, 4).map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className="group"
                >
                  <div className="glass-effect rounded-xl overflow-hidden transform transition-all duration-500 group-hover:scale-105">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="text-sm font-semibold text-white mb-1 group-hover:multicolor-text transition-all duration-300">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-400 mb-2">{product.category}</p>
                      <p className="text-sm font-bold multicolor-text">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}