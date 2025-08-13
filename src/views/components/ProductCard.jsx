import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="border rounded-lg p-4 flex flex-col hover:shadow-xl transition-shadow duration-300">
      <Link to={`/product/${product.id}`} className="flex flex-col h-full">
        <img src={product.image} alt={product.title} className="w-full h-48 object-contain mb-4" />
        <div className="flex-grow">
          <h3 className="text-lg font-semibold text-gray-800">{product.title}</h3>
        </div>
        <p className="text-xl font-bold text-indigo-600 mt-2">${product.price}</p>
      </Link>
    </div>
  );
};

export default ProductCard;