export default function Contact() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-sm border border-slate-200 p-12 text-center">
        <div className="text-5xl mb-4">📬</div>
        <h1 className="text-4xl font-extrabold text-slate-800 mb-4">Contact Us</h1>
        <div className="w-16 h-1 bg-indigo-400 rounded mx-auto mb-6"></div>
        <p className="text-slate-500 text-lg leading-relaxed mb-8">
          Have a question? We are here for you anytime.
        </p>
        <div className="flex flex-col gap-3 text-slate-500 text-sm">
          <p>📧 ahmed.fawzy.cs1@gmail.com</p>
          <p>📞 01212995907</p>
          <p>📍 Alexandria, Egypt</p>
        </div>
      </div>
    </div>
  );
}