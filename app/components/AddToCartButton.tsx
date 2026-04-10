"use client";

import { useState } from "react";

interface Props {
  productTitle: string;
}

export default function AddToCartButton({ productTitle }: Props) {
  const [show, setShow] = useState(false);

  function handleAddToCart() {
    setShow(true);
    setTimeout(() => setShow(false), 3000);
  }

  return (
    <>
      {show && (
        <div className="fixed bottom-6 right-6 z-50 bg-indigo-500 text-white px-5 py-3 rounded-2xl shadow-lg flex items-center gap-3">
          <span>🛒</span>
          <span className="font-semibold text-sm">&quot;{productTitle}&quot; added!</span>
          <button onClick={() => setShow(false)} className="ml-2 hover:text-indigo-200 font-bold">✕</button>
        </div>
      )}
      <button
        onClick={handleAddToCart}
        className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
      >
        Add to Cart
      </button>
    </>
  );
}