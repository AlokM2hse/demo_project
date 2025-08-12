import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useCartStore } from '../../models/store/cartStore';
import { AddToCartButton } from '../../components/AddToCartButton';

export default function ProductDetailsPage() {
  const { id } = useParams(); // get :id from URL
  const navigate = useNavigate();
  const {getProductById}= useCartStore()
  const product = getProductById(parseInt(id));

  useEffect(() => {
    if (!product) {
      navigate('/404', { replace: true });
    }
  }, [product, navigate]);

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto h-[66vh] place-items-center">
      <div className="relative w-full h-80 md:h-96 rounded-lg overflow-hidden">
        <img
          src={product?.image}
          alt={`Image of ${product?.name}`}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col justify-center">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">{product?.name}</h1>
        <p className="text-2xl text-blue-600 font-semibold my-4">
          ${product?.price.toFixed(2)}
        </p>
        <div className="prose lg:prose-lg text-gray-700 mt-2">
          <p>{product?.longDescription}</p>
        </div>
        <div className="mt-8">
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
