import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  MagnifyingGlassIcon, 
  ShoppingCartIcon, 
  UserIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, logout, isAuthenticated } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const mainCategories = [
    { name: 'PPR', slug: 'ppr' },
    { name: 'PVC', slug: 'pvc' },
    { name: 'Laiton', slug: 'laiton' },
    { name: 'Inox', slug: 'inox' },
    { name: 'Pompes', slug: 'pompes-surpresseurs' },
    { name: 'Sanitaire', slug: 'sanitaire' }
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-ppf-primary text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex space-x-4">
              <span>📞 +216 70 123 456</span>
              <span>📧 contact@ppf.tn</span>
            </div>
            <div className="hidden md:flex space-x-4">
              <span>Livraison gratuite à partir de 200 TND</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-ppf-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">PPF</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-ppf-dark">PPF</h1>
              <p className="text-sm text-ppf-secondary">Professionnel Pour les Fluides</p>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher des produits..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 pl-12 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ppf-primary focus:border-transparent"
                />
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-ppf-primary text-white px-4 py-1.5 rounded-lg hover:bg-ppf-primary/90 transition-colors"
                >
                  Rechercher
                </button>
              </div>
            </form>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            <Link 
              to="/cart" 
              className="relative p-2 text-ppf-dark hover:text-ppf-primary transition-colors"
            >
              <ShoppingCartIcon className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-ppf-accent text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* User Menu */}
            <div className="relative">
              {isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  <span className="hidden md:block text-sm text-ppf-dark">
                    Bonjour, {user?.firstName}
                  </span>
                  <div className="relative group">
                    <button className="p-2 text-ppf-dark hover:text-ppf-primary transition-colors">
                      <UserIcon className="h-6 w-6" />
                    </button>
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="py-2">
                        <Link
                          to="/profile"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Mon Profil
                        </Link>
                        <Link
                          to="/orders"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Mes Commandes
                        </Link>
                        <hr className="my-1" />
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                        >
                          Déconnexion
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link 
                    to="/login" 
                    className="text-sm text-ppf-dark hover:text-ppf-primary transition-colors"
                  >
                    Connexion
                  </Link>
                  <span className="text-gray-300">|</span>
                  <Link 
                    to="/register" 
                    className="text-sm text-ppf-primary hover:text-ppf-primary/80 transition-colors"
                  >
                    Inscription
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-ppf-dark hover:text-ppf-primary transition-colors"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="lg:hidden mt-4">
          <form onSubmit={handleSearch}>
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ppf-primary focus:border-transparent"
              />
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </form>
        </div>
      </div>

      {/* Navigation */}
      <nav className="border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="hidden lg:flex items-center justify-between py-3">
            <div className="flex space-x-8">
              <Link 
                to="/" 
                className="text-ppf-dark hover:text-ppf-primary transition-colors font-medium"
              >
                Accueil
              </Link>
              <Link 
                to="/categories" 
                className="text-ppf-dark hover:text-ppf-primary transition-colors font-medium"
              >
                Toutes les catégories
              </Link>
              {mainCategories.map((category) => (
                <Link
                  key={category.slug}
                  to={`/categories/${category.slug}`}
                  className="text-ppf-dark hover:text-ppf-primary transition-colors"
                >
                  {category.name}
                </Link>
              ))}
            </div>
            <div className="flex space-x-6">
              <Link 
                to="/about" 
                className="text-ppf-dark hover:text-ppf-primary transition-colors"
              >
                À propos
              </Link>
              <Link 
                to="/contact" 
                className="text-ppf-dark hover:text-ppf-primary transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-3 space-y-3">
            <Link 
              to="/" 
              className="block text-ppf-dark hover:text-ppf-primary transition-colors font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link 
              to="/categories" 
              className="block text-ppf-dark hover:text-ppf-primary transition-colors font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Toutes les catégories
            </Link>
            {mainCategories.map((category) => (
              <Link
                key={category.slug}
                to={`/categories/${category.slug}`}
                className="block text-ppf-dark hover:text-ppf-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {category.name}
              </Link>
            ))}
            <hr className="my-2" />
            <Link 
              to="/about" 
              className="block text-ppf-dark hover:text-ppf-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              À propos
            </Link>
            <Link 
              to="/contact" 
              className="block text-ppf-dark hover:text-ppf-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;