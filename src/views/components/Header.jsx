import { Link } from 'react-router-dom';
import { useCart } from '../../store/useCart';

const Header = () => {
const cartCount = useCart((state) => state.cartCount);
  return (
    <header className="bg-white shadow-md flex justify-between items-center  px-10">
      <nav className="px-6 py-4">
        <Link to="/" className="text-2xl font-bold text-gray-800">
          SuperStore
        </Link>
      </nav>
      <nav className="px-6 py-4">
        <Link to="/cart" className="font-bold text-gray-800">
          cart <sup>{cartCount}</sup>
        </Link>
      </nav>
    </header>
  );
};

export default Header;