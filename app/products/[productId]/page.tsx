export const dynamic = "force-dynamic";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
}

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  const res = await fetch(`https://dummyjson.com/products/${productId}`);
  const product: Product = await res.json();

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
      <p className="text-gray-500 mb-4">{product.description}</p>
      <p className="text-blue-600 font-bold text-xl">${product.price}</p>
    </div>
  );
}