import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-white" role="contentinfo">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Agrolink</h3>
            <p className="mt-2 text-sm text-gray-600">
              Connecting farmers and buyers for a sustainable future.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900">Quick Links</h4>
            <ul className="mt-2 space-y-2 text-sm text-gray-600">
              <li><Link to="/products" className="hover:text-primary-600">Products</Link></li>
              <li><Link to="/farmers" className="hover:text-primary-600">Farmers</Link></li>
              <li><Link to="/about" className="hover:text-primary-600">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900">Support</h4>
            <ul className="mt-2 space-y-2 text-sm text-gray-600">
              <li><Link to="/help" className="hover:text-primary-600">Help Center</Link></li>
              <li><Link to="/contact" className="hover:text-primary-600">Contact</Link></li>
              <li><Link to="/faq" className="hover:text-primary-600">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900">Legal</h4>
            <ul className="mt-2 space-y-2 text-sm text-gray-600">
              <li><Link to="/privacy" className="hover:text-primary-600">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary-600">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-gray-600">
          <p>&copy; {currentYear} Agrolink. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
