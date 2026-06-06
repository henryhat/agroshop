import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cartItems, removeFromCart, increaseQty, decreaseQty, cartTotal } =
    useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#F7F4EE] flex flex-col items-center justify-center text-center px-6">
        <p className="text-6xl mb-4">🛒</p>
        <h2 className="text-2xl font-bold text-[#1C1A14] mb-2">
          Your cart is empty
        </h2>
        <p className="text-gray-500 mb-6">Add some products to get started</p>
        <Link
          to="/shop"
          className="bg-[#2D6A4F] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#E9A61A] hover:text-[#1C1A14] transition-colors duration-300"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F4EE]">
      {/* Page Header */}
      <div className="bg-[#2D6A4F] py-14 px-6 text-center">
        <p className="text-[#E9A61A] text-sm uppercase tracking-widest mb-2">
          Your Order
        </p>
        <h1 className="text-4xl font-bold text-white">Shopping Cart</h1>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1 flex flex-col gap-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-sm p-4 flex gap-4 items-center"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-xl shrink-0"
                />

                {/* Details */}
                <div className="flex-1">
                  <h3 className="font-semibold text-[#1C1A14] text-sm md:text-base">
                    {item.name}
                  </h3>
                  <p className="text-[#2D6A4F] font-bold mt-1">
                    ₦{item.price.toLocaleString()}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="w-7 h-7 rounded-full bg-gray-100 hover:bg-[#2D6A4F] hover:text-white transition-colors font-bold text-lg flex items-center justify-center"
                    >
                      −
                    </button>
                    <span className="font-semibold text-[#1C1A14] w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="w-7 h-7 rounded-full bg-gray-100 hover:bg-[#2D6A4F] hover:text-white transition-colors font-bold text-lg flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Subtotal + Remove */}
                <div className="text-right flex flex-col items-end gap-2">
                  <p className="font-bold text-[#1C1A14]">
                    ₦{(item.price * item.quantity).toLocaleString()}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 hover:text-red-600 text-xs transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:w-80">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-bold text-[#1C1A14] mb-4">
                Order Summary
              </h2>

              {/* Item breakdown */}
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between text-sm text-gray-500 mb-2"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}

              <div className="border-t border-gray-100 mt-4 pt-4">
                <div className="flex justify-between font-bold text-[#1C1A14] text-lg">
                  <span>Total</span>
                  <span>₦{cartTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                to="/checkout"
                className="block text-center mt-6 bg-[#2D6A4F] text-white py-3 rounded-full font-semibold hover:bg-[#E9A61A] hover:text-[#1C1A14] transition-colors duration-300"
              >
                Proceed to Checkout
              </Link>

              {/* Continue Shopping */}
              <Link
                to="/shop"
                className="block text-center mt-3 text-[#2D6A4F] text-sm hover:text-[#E9A61A] transition-colors"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
