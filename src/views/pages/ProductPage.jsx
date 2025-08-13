import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProduct } from '../../store/useProduct';
import Spinner from '../components/Spinner';
import { useCart } from '../../store/useCart';
import usePageMeta from '../../hooks/useMetaTag';


const ProductPage = () => {
  usePageMeta('product');
  const { id } = useParams();
  const { product, loading, error, getProductById } = useProduct();
  const { addToCart } = useCart();
  const navigate = useNavigate()

  useEffect(() => {
    getProductById(id);
  }, [id, getProductById]);

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-500 text-center">{error}</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="md:flex md:items-center">
        <div className="md:w-1/2">
          <img className="w-full max-w-sm mx-auto rounded-lg object-contain" src={product.image} alt={product.title} />
        </div>
        <div className="md:w-1/2 mt-6 md:mt-0 md:ml-6">
          <h2 className="text-3xl font-bold text-gray-800">{product.title}</h2>
          <p className="text-gray-600 mt-2 capitalize">{product.category}</p>
          <p className="text-2xl font-bold text-indigo-600 mt-4">${product.price}</p>
          <div className="mt-4">
            <h3 className="text-gray-700 text-lg font-semibold">Description</h3>
            <p className="text-gray-600 mt-2">{product.description}</p>
          </div>
          <button
            onClick={() => { addToCart(product), navigate("/cart") }}
            className="px-4 py-2 mt-5 bg-blue-600 text-white rounded cursor-pointer hover:bg-blue-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;