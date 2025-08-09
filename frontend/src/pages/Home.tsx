import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRightIcon,
  ShieldCheckIcon,
  TruckIcon,
  PhoneIcon,
  StarIcon
} from '@heroicons/react/24/outline';

const Home: React.FC = () => {
  const featuredCategories = [
    {
      name: 'PPR (Polypropylene Random Copolymer)',
      slug: 'ppr',
      description: 'Tubes et raccords PPR pour installations sanitaires et chauffage',
      image: '/api/placeholder/400/300',
      productCount: '200+ produits'
    },
    {
      name: 'PVC (Polyvinyl Chloride)',
      slug: 'pvc',
      description: 'Tubes et raccords PVC pour canalisations sous pression',
      image: '/api/placeholder/400/300',
      productCount: '150+ produits'
    },
    {
      name: 'Laiton (Brass)',
      slug: 'laiton',
      description: 'Raccords et vannes en laiton pour plomberie',
      image: '/api/placeholder/400/300',
      productCount: '80+ produits'
    },
    {
      name: 'Inox (Acier Inoxydable)',
      slug: 'inox',
      description: 'Tubes, raccords et vannes en acier inoxydable',
      image: '/api/placeholder/400/300',
      productCount: '120+ produits'
    },
    {
      name: 'Pompes & Surpresseurs',
      slug: 'pompes-surpresseurs',
      description: 'Pompes et systèmes de surpression',
      image: '/api/placeholder/400/300',
      productCount: '50+ produits'
    },
    {
      name: 'Sanitaire',
      slug: 'sanitaire',
      description: 'Équipements sanitaires et robinetterie',
      image: '/api/placeholder/400/300',
      productCount: '100+ produits'
    }
  ];

  const features = [
    {
      icon: ShieldCheckIcon,
      title: 'Qualité Garantie',
      description: 'Produits certifiés conformes aux normes européennes'
    },
    {
      icon: TruckIcon,
      title: 'Livraison Rapide',
      description: 'Livraison gratuite à partir de 200 TND'
    },
    {
      icon: PhoneIcon,
      title: 'Support Expert',
      description: 'Conseil technique professionnel'
    },
    {
      icon: StarIcon,
      title: '15 ans d\'expérience',
      description: 'Leader en Tunisie dans les équipements fluides'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-ppf-primary to-ppf-accent text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in">
              PPF - Professionnel Pour les Fluides
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-blue-100 animate-slide-up">
              Votre partenaire de confiance pour tous vos besoins en équipements de plomberie 
              et systèmes de fluides en Tunisie
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Link 
                to="/categories" 
                className="bg-white text-ppf-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
              >
                Découvrir nos produits
                <ArrowRightIcon className="ml-2 h-5 w-5" />
              </Link>
              <Link 
                to="/contact" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-ppf-primary transition-colors inline-flex items-center justify-center"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white opacity-10 rounded-full animate-bounce-gentle"></div>
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-white opacity-10 rounded-full animate-bounce-gentle" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white opacity-10 rounded-full animate-bounce-gentle" style={{animationDelay: '2s'}}></div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-ppf-primary text-white rounded-full mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-ppf-dark mb-2">{feature.title}</h3>
                <p className="text-ppf-secondary">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-ppf-dark mb-4">
              Nos Catégories de Produits
            </h2>
            <p className="text-xl text-ppf-secondary max-w-3xl mx-auto">
              Découvrez notre gamme complète d'équipements professionnels pour tous vos projets de plomberie
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCategories.map((category, index) => (
              <Link
                key={category.slug}
                to={`/categories/${category.slug}`}
                className="category-card bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl"
              >
                <div className="relative h-48 bg-gradient-to-br from-ppf-primary to-ppf-accent">
                  <div className="absolute inset-0 bg-black opacity-20"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-sm font-medium">{category.productCount}</div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-ppf-dark mb-2">{category.name}</h3>
                  <p className="text-ppf-secondary mb-4">{category.description}</p>
                  <div className="flex items-center text-ppf-primary font-medium">
                    Voir les produits
                    <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              to="/categories" 
              className="btn btn-primary px-8 py-3 text-lg"
            >
              Voir toutes les catégories
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-ppf-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">1000+</div>
              <div className="text-blue-100">Produits disponibles</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Clients satisfaits</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">15</div>
              <div className="text-blue-100">Années d'expérience</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">24h</div>
              <div className="text-blue-100">Livraison rapide</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-ppf-dark mb-4">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-xl text-ppf-secondary mb-8 max-w-2xl mx-auto">
            Contactez nos experts pour obtenir des conseils personnalisés et un devis gratuit
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="btn btn-primary px-8 py-3 text-lg"
            >
              Demander un devis
            </Link>
            <a 
              href="tel:+21670123456" 
              className="btn btn-outline px-8 py-3 text-lg"
            >
              Appeler maintenant
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;