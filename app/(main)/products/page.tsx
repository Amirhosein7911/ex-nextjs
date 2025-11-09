export const revalidate = 60; 

async function getProducts() {
  const res = await fetch("https://fakestoreapi.com/products?limit=6", {
    next: { revalidate }, 
  });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts();
  const generatedAt = new Date().toISOString();
  const fa = (await import("../../locals/fa")).default;
  return (
    <main className="min-h-screen px-6 md:px-12 lg:px-20 py-12">
      <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">{fa.productsTitle}</h1>
      <p className="text-sm text-gray-500 mt-1">{fa.productsGeneratedAtLabel}: {new Date(generatedAt).toLocaleString("fa-IR")}</p>
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {products.map((p: any) => (
          <div key={p.id} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <div className="font-bold text-gray-900 line-clamp-2">{p.title}</div>
            <div className="text-indigo-700 mt-2">{Number(p.price).toLocaleString("fa-IR")} {fa.productsCurrency}</div>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-6">{fa.productsIsrNote}</p>
    </main>
  );
}


