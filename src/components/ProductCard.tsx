import { Link } from "react-router-dom";
import { Product } from "../services/api";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      to={`/products/${product._id}`}
      className="border rounded-lg p-4 hover:shadow-md transition block"
    >
      <div className="aspect-square bg-gray-100 rounded mb-3 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "/images/placeholder.jpg";
          }}
        />
      </div>
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.category}</p>
      <p className="mt-2 font-medium">Rs. {product.price}</p>
    </Link>
  );
}