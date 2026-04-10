import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <div className="text-6xl mb-6">🛍️</div>
        <h1 className="text-5xl font-extrabold text-slate-800 mb-4">
          Welcome to <span className="text-indigo-500">NextShop</span>
        </h1>
        <p className="text-slate-500 text-lg mb-10">
          Discover the best products at the best prices.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/products" className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold transition">
            Shop Now
          </Link>
          <Link href="/cart" className="border border-indigo-400 text-indigo-500 hover:bg-indigo-50 px-6 py-3 rounded-xl font-semibold transition">
            View Cart
          </Link>
        </div>
      </div>
      <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl w-full">
        {[
          { icon: "🚀", title: "Fast Delivery", desc: "Get your orders in no time." },
          { icon: "🔒", title: "Secure Payments", desc: "Your transactions are safe." },
          { icon: "🎁", title: "Best Deals", desc: "Exclusive offers just for you." },
        ].map((f) => (
          <div key={f.title} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-200 hover:shadow-md transition">
            <div className="text-4xl mb-3">{f.icon}</div>
            <h3 className="font-bold text-slate-800 mb-1">{f.title}</h3>
            <p className="text-slate-500 text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}