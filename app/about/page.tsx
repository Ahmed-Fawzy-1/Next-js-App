export default function About() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-sm border border-slate-200 p-12 text-center">
        <div className="text-5xl mb-4">🏪</div>
        <h1 className="text-4xl font-extrabold text-slate-800 mb-4">About Us</h1>
        <div className="w-16 h-1 bg-indigo-400 rounded mx-auto mb-6"></div>
        <p className="text-slate-500 text-lg leading-relaxed">
          We are a modern e-commerce platform built with Next.js.
          Our mission is to provide the best shopping experience
          with fast delivery and secure payments.
        </p>
      </div>
    </div>
  );
}