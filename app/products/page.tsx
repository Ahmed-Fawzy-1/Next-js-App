import Image from "next/image";
import AddToCartButton from "../components/AddToCartButton";

export const revalidate = 60;

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

export default async function Products() {
  await new Promise((r) => setTimeout(r, 1000));
  const res = await fetch("https://dummyjson.com/products");
  if (!res.ok) throw new Error("Failed to fetch products");
  const data = await res.json();
  const products: Product[] = data.products;

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-slate-800 mb-2">Our Products</h1>
        <div className="w-16 h-1 bg-indigo-400 rounded mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-200 p-4 transition-all duration-300">
              <div className="overflow-hidden rounded-xl mb-4 bg-slate-50">
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  priority={product.id <= 2}
                />
              </div>
              <h2 className="font-bold text-slate-800 truncate mb-3">{product.title}</h2>
              <div className="flex justify-between items-center">
                <p className="text-2xl font-black text-indigo-500">${product.price}</p>
                <AddToCartButton productTitle={product.title} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}