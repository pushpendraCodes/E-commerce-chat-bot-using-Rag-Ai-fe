import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById, Product } from "../services/api";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (id) getProductById(id).then(setProduct);
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10 animate-pulse">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="aspect-square bg-gray-200 rounded-xl" />
          <div className="space-y-4">
            <div className="h-6 bg-gray-200 rounded w-2/3" />
            <div className="h-4 bg-gray-200 rounded w-1/3" />
            <div className="h-24 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-10">
        {/* Image */}
        <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden border">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "/images/placeholder.jpg";
            }}
          />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <span className="inline-block w-fit text-xs font-medium tracking-wide uppercase text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full mb-3">
            {product.category}
          </span>

          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

          <p className="mt-3 text-2xl font-semibold text-gray-900">
            Rs. {product.price.toLocaleString("en-IN")}
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">{product.description}</p>

          {/* Features */}
          {product.features?.length > 0 && (
            <div className="mt-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-2">Features</h2>
              <div className="flex flex-wrap gap-2">
                {product.features.map((f) => (
                  <span
                    key={f}
                    className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Warranty / Shipping */}
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div className="border rounded-lg p-3">
              <p className="text-gray-400">Warranty</p>
              <p className="font-medium text-gray-900">{product.warranty}</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-gray-400">Shipping</p>
              <p className="font-medium text-gray-900">{product.shipping}</p>
            </div>
          </div>

          <button className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 transition text-white font-medium py-3 rounded-lg">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Specifications */}
      {product.specifications && Object.keys(product.specifications).length > 0 && (
        <div className="mt-12">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h2>
          <div className="border rounded-xl divide-y">
            {Object.entries(product.specifications).map(([k, v]) => (
              <div key={k} className="flex justify-between px-4 py-3 text-sm">
                <span className="text-gray-500">{k}</span>
                <span className="font-medium text-gray-900">{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}