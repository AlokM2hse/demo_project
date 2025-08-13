import { useEffect } from 'react';
import Spinner from '../components/Spinner';
import ProductCard from '../components/ProductCard';
import { useProduct } from '../../store/useProduct';
import usePageMeta from '../../hooks/useMetaTag';

const HomePage = () => {
        usePageMeta('home');
  const { products, loading, error, getProducts } = useProduct();

  useEffect(() => {
    getProducts();
  }, [getProducts]);

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products && products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;