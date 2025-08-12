import usePageMeta from '../../hooks/usePageMeta';
import { products } from '../../models/data/data';
import Card from '../../components/Card';

const HomePage = () => {
  usePageMeta('Home', '/home-favicon.png');

  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-500 mb-8 text-center">
        Explore Our Collection
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <Card key={product?.id} product={product} />
        ))}
      </div>
    </div>
  );
};
export default HomePage;