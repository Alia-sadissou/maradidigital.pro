
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const GallerySection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentCategory, setCurrentCategory] = useState('realisations');

  const categories = {
    realisations: {
      title: " Nos Réalisations",
      items: [
        { image: "/placeholder.svg", title: "Site vitrine - Boutique Aïsha", description: "Site e-commerce pour vente de tissus" },
        { image: "/placeholder.svg", title: "Site vitrine - Restaurant Zara", description: "Présentation des spécialités culinaires" },
        { image: "/placeholder.svg", title: "Site vitrine - Coiffure Moderne", description: "Portfolio et prise de rendez-vous" }
      ]
    },
    formations: {
      title: " Nos Formations", 
      items: [
        { image: "/lovable-uploads/5d528349-4f84-43ab-a14a-48e1c67834e2.png", title: "Formation WhatsApp Business", description: "20 commerçants formés en décembre 2024" },
        { image: "/placeholder.svg", title: "Atelier Photo Produits", description: "Techniques de photographie commerciale" },
        { image: "/placeholder.svg", title: "Formation Réseaux Sociaux", description: "Stratégies marketing digital" }
      ]
    },
    temoignages: {
      title: " Témoignages Clients",
      items: [
        { image: "/placeholder.svg", title: "Amadou - Vendeur tissus", description: "Augmentation de 40% des ventes" },
        { image: "/placeholder.svg", title: "Aïsha - Coiffeuse", description: "Clientèle doublée en 3 mois" },
        { image: "/placeholder.svg", title: "Maman Zara - Restauratrice", description: "Visibilité dans toute la ville" }
      ]
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('galerie');
      if (element) {
        const rect = element.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;
        setIsVisible(isInView);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="galerie" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-maradi-blue mb-6">
             Notre Galerie
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez nos réalisations, formations et les témoignages de nos bénéficiaires
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 p-2 rounded-full">
            {Object.entries(categories).map(([key, category]) => (
              <button
                key={key}
                onClick={() => setCurrentCategory(key)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  currentCategory === key 
                    ? 'bg-maradi-orange text-white shadow-lg' 
                    : 'text-maradi-blue hover:bg-white'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories[currentCategory].items.map((item, index) => (
            <div 
              key={index}
              className={`group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden ${
                isVisible ? 'animate-bounce-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-maradi-blue bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <ExternalLink className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-maradi-blue mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
