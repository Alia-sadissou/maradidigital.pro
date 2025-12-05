
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: "Amadou Moussa",
      business: "Vendeur de tissus au Grand Marché",
      text: "Grâce à mon site vitrine, mes clients me trouvent facilement ! Mes ventes ont augmenté de 40% en 3 mois.",
      rating: 5,
      image: "👨‍💼"
    },
    {
      name: "Aïsha Ibrahim",
      business: "Coiffeuse à Sabon Gari",
      text: "La formation WhatsApp Business m'a transformée ! Je gère maintenant mes rendez-vous en ligne et j'ai doublé ma clientèle.",
      rating: 5,
      image: "👩‍💼"
    },
    {
      name: "Maman Zara",
      business: "Restauratrice spécialiste du riz au gras",  
      text: "Mes photos de plats sur Facebook attirent des clients de toute la ville. Maradi Digital Pro a changé ma vie !",
      rating: 5,
      image: "👩‍🍳"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('testimonials');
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

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-maradi-blue to-blue-800 text-white">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
             Témoignages & Réussites
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Découvrez comment nos bénéficiaires ont transformé leur activité
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className={`bg-white text-gray-900 rounded-2xl shadow-2xl p-8 md:p-12 transition-all duration-1000 ${isVisible ? 'animate-bounce-in' : 'opacity-0'}`}>
            <div className="flex items-center justify-center mb-6">
              <Quote className="w-8 h-8 text-maradi-orange" />
            </div>

            <div className="text-center mb-8">
              <div className="text-6xl mb-4 animate-float">
                {testimonials[currentSlide].image}
              </div>
              <h3 className="text-2xl font-bold text-maradi-blue mb-2">
                {testimonials[currentSlide].name}
              </h3>
              <p className="text-maradi-orange font-semibold mb-4">
                {testimonials[currentSlide].business}
              </p>
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>

            <blockquote className="text-lg md:text-xl text-center text-gray-700 leading-relaxed mb-8">
              "{testimonials[currentSlide].text}"
            </blockquote>

            <div className="flex justify-center space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-maradi-orange' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white text-maradi-blue p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white text-maradi-blue p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
