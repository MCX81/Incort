import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              InCort<span className="text-green-500">.ro</span>
            </h3>
            <p className="text-sm mb-4">
              Magazinul tău de încredere pentru echipamente outdoor, camping și aventură.
              Peste 15 ani de experiență în România.
            </p>
            <div className="flex space-x-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Link-uri Rapide</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/catalog" className="hover:text-green-500 transition-colors">
                  Catalog Produse
                </Link>
              </li>
              <li>
                <Link to="/despre" className="hover:text-green-500 transition-colors">
                  Despre Noi
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-green-500 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/termeni" className="hover:text-green-500 transition-colors">
                  Termeni și Condiții
                </Link>
              </li>
              <li>
                <Link to="/politica-confidentialitate" className="hover:text-green-500 transition-colors">
                  Politică Confidențialitate
                </Link>
              </li>
              <li>
                <Link to="/retururi" className="hover:text-green-500 transition-colors">
                  Politică Retururi
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold mb-4">Servicii Clienți</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/account" className="hover:text-green-500 transition-colors">
                  Contul Meu
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-green-500 transition-colors">
                  Urmărire Comandă
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-green-500 transition-colors">
                  Întrebări Frecvente
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-green-500 transition-colors">
                  Informații Livrare
                </Link>
              </li>
              <li>
                <Link to="/payment" className="hover:text-green-500 transition-colors">
                  Modalități Plată
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info & Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm mb-6">
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>Str. Outdoor Adventure 123<br />București, România</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-green-500 flex-shrink-0" />
                <a href="tel:+40212345678" className="hover:text-green-500 transition-colors">
                  +40 21 234 5678
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-green-500 flex-shrink-0" />
                <a href="mailto:contact@incort.ro" className="hover:text-green-500 transition-colors">
                  contact@incort.ro
                </a>
              </li>
            </ul>

            <h4 className="text-white font-semibold mb-3">Newsletter</h4>
            <form className="space-y-2">
              <Input
                type="email"
                placeholder="Email-ul tău"
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
              <Button className="w-full bg-green-600 hover:bg-green-700">
                Abonează-te
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © 2025 InCort.ro. Toate drepturile rezervate.
            </p>
            <div className="flex items-center space-x-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" className="h-8 opacity-70" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-8 opacity-70" />
              <div className="text-xs bg-gray-700 px-3 py-1 rounded">
                ANPC
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
