import React from 'react';
import { Check, Star, Zap, Crown } from 'lucide-react';

const Pricing = () => {
  const packages = [
    {
      name: 'Site Vitrine',
      price: '890',
      duration: '€',
      description: 'Perfect pour présenter votre activité',
      features: [
        'Design responsive moderne',
        'Jusqu\'à 5 pages',
        'Optimisation SEO de base',
        'Formulaire de contact',
        'Hébergement 1 an inclus',
        'Support technique 3 mois',
      ],
      icon: <Star className="w-8 h-8" />,
      popular: false,
      color: 'blue',
    },
    {
      name: 'Site E-Commerce',
      price: '1890',
      duration: '€',
      description: 'Solution complète de vente en ligne',
      features: [
        'Boutique en ligne complète',
        'Gestion des produits',
        'Panier et paiement sécurisé',
        'Dashboard administrateur',
        'Optimisation SEO avancée',
        'Formation incluse',
        'Support technique 6 mois',
      ],
      icon: <Zap className="w-8 h-8" />,
      popular: true,
      color: 'purple',
    },
    {
      name: 'Application Web',
      price: '2890',
      duration: '€',
      description: 'Développement sur-mesure',
      features: [
        'Application web personnalisée',
        'Base de données complexe',
        'Authentification utilisateurs',
        'API REST intégrée',
        'Dashboard analytics',
        'Tests et déploiement',
        'Support technique 1 an',
      ],
      icon: <Crown className="w-8 h-8" />,
      popular: false,
      color: 'green',
    },
  ];

  const getColorClasses = (color: string, popular: boolean) => {
    const colors = {
      blue: {
        gradient: 'from-blue-600 to-blue-700',
        border: popular ? 'border-blue-500' : 'border-gray-700',
        button: 'bg-blue-600 hover:bg-blue-700',
        icon: 'text-blue-400',
      },
      purple: {
        gradient: 'from-purple-600 to-blue-600',
        border: popular ? 'border-purple-500' : 'border-gray-700',
        button: 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700',
        icon: 'text-purple-400',
      },
      green: {
        gradient: 'from-green-600 to-emerald-600',
        border: popular ? 'border-green-500' : 'border-gray-700',
        button: 'bg-green-600 hover:bg-green-700',
        icon: 'text-green-400',
      },
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="pricing" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Mes formules
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Des solutions adaptées à vos besoins et votre budget. Tous les projets incluent un suivi personnalisé.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => {
            const colors = getColorClasses(pkg.color, pkg.popular);
            
            return (
              <div
                key={index}
                className={`relative bg-gray-800 rounded-2xl p-8 border-2 transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                  pkg.popular 
                    ? `${colors.border} shadow-lg shadow-purple-500/20` 
                    : `${colors.border} hover:border-blue-400`
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                      Plus populaire
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${colors.gradient} rounded-xl mb-4`}>
                    <div className="text-white">
                      {pkg.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                  <p className="text-gray-400 mb-4">{pkg.description}</p>
                  
                  <div className="flex items-center justify-center">
                    <span className="text-4xl md:text-5xl font-bold text-white">{pkg.price}</span>
                    <span className="text-gray-400 ml-2">{pkg.duration}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`w-full py-4 ${colors.button} text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg`}
                >
                  Commencer le projet
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-8 border border-gray-600">
            <h3 className="text-2xl font-bold text-white mb-4">Projet sur-mesure ?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Votre projet ne correspond à aucune formule ? Contactez-moi pour un devis personnalisé. 
              Je m'adapte à vos besoins spécifiques et votre budget.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
            >
              Demander un devis
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;