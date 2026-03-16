import React, { useContext } from "react";
import { contextcart } from '../common/contextfile/contextapi'
import { Link } from 'react-router-dom';

export default function Checkout() {
    const { cartitem, setcartitem } = useContext(contextcart)
    const subtotal = cartitem.reduce((accumulator, v) => accumulator + v.price * v.qty, 0);
      const tax = Number((subtotal * 0.18).toFixed(2));
    const Shipping = 99
    const total = subtotal + tax + Shipping
    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

                {/* Address Form */}
                <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow">
                    <h2 className="text-2xl font-semibold mb-6">Checkout</h2>

                    {/* Contact Details */}
                    <div className="mb-6">
                        <h3 className="text-lg font-medium mb-3">Contact Information</h3>

                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full border p-3 rounded-lg mb-3"
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full border p-3 rounded-lg mb-3"
                        />

                        <input
                            type="text"
                            placeholder="Phone Number"
                            className="w-full border p-3 rounded-lg"
                        />
                    </div>

                    {/* Address */}
                    <div className="mb-6">
                        <h3 className="text-lg font-medium mb-3">Shipping Address</h3>

                        <input
                            type="text"
                            placeholder="Street Address"
                            className="w-full border p-3 rounded-lg mb-3"
                        />

                        <input
                            type="text"
                            placeholder="Apartment, suite, etc (optional)"
                            className="w-full border p-3 rounded-lg mb-3"
                        />

                        <div className="grid grid-cols-2 gap-3 mb-3">
                            <input
                                type="text"
                                placeholder="City"
                                className="border p-3 rounded-lg"
                            />

                            <input
                                type="text"
                                placeholder="State"
                                className="border p-3 rounded-lg"
                            />
                        </div>

                        <input
                            type="text"
                            placeholder="Pincode"
                            className="w-full border p-3 rounded-lg"
                        />
                    </div>

                    {/* Payment */}
                    <div>
                        <h3 className="text-lg font-medium mb-3">Payment Method</h3>

                        <div className="space-y-2">
                            <label className="flex items-center gap-2">
                                <input type="radio" name="payment" />
                                Cash on Delivery
                            </label>

                            <label className="flex items-center gap-2">
                                <input type="radio" name="payment" />
                                Credit / Debit Card
                            </label>

                            <label className="flex items-center gap-2">
                                <input type="radio" name="payment" />
                                UPI
                            </label>
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="bg-white p-6 rounded-2xl shadow h-fit">
                    <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

                    <div className="flex justify-between mb-2">
                        <span>Subtotal</span>
                        <span>₹{subtotal}</span>
                    </div>



                    <div className="flex justify-between mb-2">
                        <span>Tax</span>
                        <span>{tax}</span>
                    </div>


                    <div className="flex justify-between mb-2">
                        <span>Shipping</span>
                        <span>₹{Shipping}</span>
                    </div>



                    <div className="flex justify-between font-semibold text-lg border-t pt-4">
                        <span>Total</span>
                        <span>₹{total}</span>
                    </div>

                    <button className="w-full mt-6 bg-black text-white py-3 rounded-xl hover:bg-gray-800">
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    );
}
