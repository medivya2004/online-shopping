import React, { useState } from "react";
import { useCart } from "../Context/CartContext";
import OrderConfirmation from "./OrderConfirmation";
import { Package, MapPin, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();

  const [deliveryDetails, setDeliveryDetails] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });

  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setDeliveryDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    clearCart();
    setIsConfirmed(true);
  };

  if (isConfirmed) {
    return <OrderConfirmation deliveryDetails={deliveryDetails} />;
  }

  return (
    <div className="container mx-auto px-4 md:px-8 pt-8">
      <h2 className="text-5xl font-extrabold text-white mb-10 tracking-tight">
        Finalize Order
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Shipping Form */}
        <div className="lg:col-span-2 p-8 bg-gray-900 rounded-2xl shadow-2xl border border-gray-800">
          <h3 className="text-3xl font-bold text-orange-400 mb-6 flex items-center space-x-3 border-b border-gray-700 pb-4">
            <MapPin className="w-7 h-7 text-orange-500" />
            <span>Shipping Information</span>
          </h3>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {Object.keys(deliveryDetails).map((key) => (
              <div key={key}>
                <label
                  htmlFor={key}
                  className="block text-sm font-semibold text-gray-300 capitalize mb-1"
                >
                  {key === "zip" ? "Pin Code" : key}
                </label>

                <input
                  type={key === "zip" ? "number" : "text"}
                  id={key}
                  name={key}
                  value={deliveryDetails[key]}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-5 py-3 border border-gray-700 rounded-xl shadow-inner text-white bg-gray-800 placeholder-gray-500"
                />
              </div>
            ))}

            <button
              type="submit"
              className="w-full py-4 bg-orange-600 text-white font-extrabold text-xl rounded-full shadow-lg shadow-orange-800/50 hover:bg-orange-700 transition duration-300 flex items-center justify-center space-x-2 uppercase tracking-wider"
            >
              <Zap className="w-6 h-6" />
              <span>
                Pay and Confirm Order (₹{cartTotal.toFixed(2)})
              </span>
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1 p-8 bg-gray-900 rounded-2xl shadow-2xl sticky top-20 h-fit border border-gray-800">
          <h3 className="text-3xl font-bold text-white mb-5 border-b border-gray-700 pb-3 flex items-center space-x-2">
            <Package className="w-6 h-6 text-orange-400" />
            <span>Summary</span>
          </h3>

          <div className="space-y-4 text-gray-400">
            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between border-b border-gray-800 pb-2"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))
            )}

          <div className="space-y-4 text-gray-300 mt-6">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-400">Free</span>
            </div>

            <div className="flex justify-between border-t border-gray-700 pt-4 text-xl font-bold">
              <span>Total</span>
              <span className="text-orange-400">
                ₹{cartTotal.toFixed(2)}
              </span>
            </div>
          </div>
         </div>


          <Link
            to="/cart"
            className="w-full mt-8 py-4 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition"
          >
            PROCEED SECURELY
          </Link>

          <p className="text-xs text-gray-500 text-center mt-4">
            All transactions are encrypted and secure.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;