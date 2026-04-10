"use client";

import { useEffect, useState } from "react";

interface CartProduct {
  id: number;
  title: string;
  quantity: number;
  price: number;
  total: number;
}

export default function Cart() {
  const [products, setProducts] = useState<CartProduct[]>([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/carts/1")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setCartTotal(data.total);
        setLoading(false);
      });
  }, []);

  function handleDelete(id: number) {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    const newTotal = updated.reduce((sum, p) => sum + p.total, 0);
    setCartTotal(Math.round(newTotal * 100) / 100);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-500 text-lg">Loading cart...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-8">
          🛒 Your Cart
        </h1>

        {products.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-10 text-center text-gray-400">
            <p className="text-5xl mb-4">🛍️</p>
            <p className="text-xl font-semibold">Your cart is empty!</p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {products.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow flex items-center justify-between px-6 py-4 hover:shadow-md transition"
                >
                  <div>
                    <p className="font-bold text-gray-800">{item.title}</p>
                    <p className="text-sm text-gray-500">
                      x{item.quantity} — ${item.price} each
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-blue-600 font-bold">${item.total}</span>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="bg-red-100 hover:bg-red-200 text-red-600 px-3 py-1 rounded-lg text-sm font-semibold transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="mt-8 bg-blue-600 text-white rounded-2xl shadow p-6 flex justify-between items-center">
              <span className="text-xl font-bold">Total</span>
              <span className="text-3xl font-extrabold">${cartTotal}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}