import { Link } from "react-router-dom";
import { AddToCartButton } from "./AddToCartButton";

const Card = ({ product }) => {
  return (
    <div className="bg-white group block border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
      <Link to={`/${product?.name}/${product?.id}`} className="cursor-pointer">
        <div className="relative w-full h-64">
          <img
            src={product?.image}
            alt={product?.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 truncate">
            {product?.name}
          </h3>
          <p className="text-gray-500 mt-1">
            ${product?.price?.toFixed(2)}
          </p>
        </div>
      </Link>

      <div className="p-4">
        <AddToCartButton product={product} />
      </div>
    </div>
  );
};

export default Card;
