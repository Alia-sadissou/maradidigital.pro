
import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Message envoyé:', formData);
    
    toast({
      title: "📧 Message envoyé !",
      description: "Nous vous répondrons dans les plus brefs délais.",
    });

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-maradi-blue mb-6">
            📞 Nous contacter
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une question ? Un projet ? N'hésitez pas à nous contacter !
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-maradi-blue mb-8">
              Informations de contact
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="bg-maradi-orange/10 w-12 h-12 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-maradi-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-maradi-blue">📌 Adresse</h4>
                  <p className="text-gray-600">Maradi – Niger</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-maradi-orange/10 w-12 h-12 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-maradi-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-maradi-blue">📞 WhatsApp</h4>
                  <p className="text-gray-600">+227 88 91 18 08</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-maradi-orange/10 w-12 h-12 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-maradi-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-maradi-blue">📧 Email</h4>
                  <p className="text-gray-600">maradidigitalpro@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h4 className="text-xl font-bold text-maradi-blue mb-6">🌐 Suivez-nous</h4>
              <div className="flex space-x-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transform hover:scale-105 transition-all duration-300">
                  Facebook
                </button>
                <button className="bg-pink-600 hover:bg-pink-700 text-white p-3 rounded-full transform hover:scale-105 transition-all duration-300">
                  Instagram
                </button>
                <button className="bg-black hover:bg-gray-800 text-white p-3 rounded-full transform hover:scale-105 transition-all duration-300">
                  TikTok
                </button>
                <button className="bg-blue-800 hover:bg-blue-900 text-white p-3 rounded-full transform hover:scale-105 transition-all duration-300">
                  LinkedIn
                </button>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-maradi-blue font-semibold mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maradi-orange focus:border-transparent transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-maradi-blue font-semibold mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maradi-orange focus:border-transparent transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-maradi-blue font-semibold mb-2">
                  Sujet *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maradi-orange focus:border-transparent transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-maradi-blue font-semibold mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maradi-orange focus:border-transparent transition-all duration-300"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-maradi-orange hover:bg-orange-600 text-white py-3 px-6 rounded-lg font-semibold transform hover:scale-105 transition-all duration-300 hover:shadow-lg"
              >
                📧 Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
