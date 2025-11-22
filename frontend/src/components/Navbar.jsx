import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Heart, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';
import { categories } from '../mock/mockData';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const cartItemsCount = 0; // Will be connected to cart context later
  const wishlistCount = 0;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${searchQuery}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-green-700 to-green-600 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span>Transport gratuit pentru comenzi peste 300 Lei</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/contact" className="hover:text-green-200 transition-colors">Contact</Link>
            <Link to="/despre" className="hover:text-green-200 transition-colors">Despre Noi</Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-green-700">
              <span className="text-green-800">InCort</span>
              <span className="text-green-600">.ro</span>
            </div>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:block">
            <div className="relative">
              <Input
                type="text"
                placeholder="Caută produse, categorii, branduri..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10"
              />
              <Button
                type="submit"
                size="icon"
                variant="ghost"
                className="absolute right-0 top-0 h-full hover:bg-transparent"
              >
                <Search className="h-5 w-5 text-gray-500" />
              </Button>
            </div>
          </form>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="relative" asChild>
              <Link to="/wishlist">
                <Heart className="h-6 w-6" />
                {wishlistCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500">
                    {wishlistCount}
                  </Badge>
                )}
              </Link>
            </Button>

            <Button variant="ghost" size="icon" className="relative" asChild>
              <Link to="/cart">
                <ShoppingCart className="h-6 w-6" />
                {cartItemsCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-green-600">
                    {cartItemsCount}
                  </Badge>
                )}
              </Link>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <User className="h-6 w-6" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link to="/account">Contul Meu</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/orders">Comenzile Mele</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/wishlist">Lista Dorințe</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/login">Autentificare</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="mt-4 md:hidden">
          <div className="relative">
            <Input
              type="text"
              placeholder="Caută produse..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10"
            />
            <Button
              type="submit"
              size="icon"
              variant="ghost"
              className="absolute right-0 top-0 h-full"
            >
              <Search className="h-5 w-5 text-gray-500" />
            </Button>
          </div>
        </form>
      </div>

      {/* Categories Bar */}
      <div className="border-t border-gray-200 hidden md:block">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-1 py-3 overflow-x-auto">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="font-medium hover:bg-green-50 hover:text-green-700">
                  <Menu className="h-4 w-4 mr-2" />
                  Toate Categoriile
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64">
                {categories.map((category) => (
                  <DropdownMenuItem key={category.id} asChild>
                    <Link to={`/catalog?category=${category.slug}`}>
                      {category.name} ({category.count})
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/catalog?filter=nou">
              <Button variant="ghost" className="hover:bg-green-50 hover:text-green-700">
                Produse Noi
              </Button>
            </Link>
            <Link to="/catalog?filter=sale">
              <Button variant="ghost" className="hover:bg-green-50 hover:text-green-700">
                Oferte Speciale
              </Button>
            </Link>
            <Link to="/catalog?category=cutite">
              <Button variant="ghost" className="hover:bg-green-50 hover:text-green-700">
                Cutite
              </Button>
            </Link>
            <Link to="/catalog?category=corturi">
              <Button variant="ghost" className="hover:bg-green-50 hover:text-green-700">
                Corturi
              </Button>
            </Link>
            <Link to="/catalog?category=rucsacuri">
              <Button variant="ghost" className="hover:bg-green-50 hover:text-green-700">
                Rucsacuri
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="container mx-auto px-4 py-4">
            <div className="space-y-2">
              <Link to="/catalog" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">
                  Toate Produsele
                </Button>
              </Link>
              <Link to="/catalog?filter=nou" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">
                  Produse Noi
                </Button>
              </Link>
              <Link to="/catalog?filter=sale" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">
                  Oferte Speciale
                </Button>
              </Link>
              <div className="pt-2 border-t">
                <p className="text-sm font-semibold text-gray-600 px-3 py-2">Categorii Populare</p>
                {categories.slice(0, 8).map((category) => (
                  <Link
                    key={category.id}
                    to={`/catalog?category=${category.slug}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Button variant="ghost" className="w-full justify-start text-sm">
                      {category.name}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
