import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Tent, Backpack, Mountain, Truck, Shield, HeadphonesIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import ProductCard from '../components/ProductCard';
import { categories, featuredProducts, newArrivals, saleProducts } from '../mock/mockData';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-green-100 to-amber-50 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-green-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Aventura Începe
                <span className="block text-green-700">Cu Echipamentul Potrivit</span>
              </h1>
              <p className="text-lg text-gray-700">
                Descoperiți cea mai largă gamă de echipamente outdoor și camping din România.
                Calitate superioară, prețuri competitive și livrare rapidă.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-lg px-8" asChild>
                  <Link to="/catalog">
                    Explorează Produsele
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 border-2 border-green-600 text-green-700 hover:bg-green-50" asChild>
                  <Link to="/catalog?filter=sale">
                    Oferte Speciale
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80"
                alt="Camping Equipment"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white border-y border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 p-4 rounded-full">
                <Truck className="h-8 w-8 text-green-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Transport Gratuit</h3>
                <p className="text-sm text-gray-600">Comenzi peste 300 Lei</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 p-4 rounded-full">
                <Shield className="h-8 w-8 text-green-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Garanție Extinsă</h3>
                <p className="text-sm text-gray-600">Pe toate produsele</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 p-4 rounded-full">
                <HeadphonesIcon className="h-8 w-8 text-green-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Suport Clienți</h3>
                <p className="text-sm text-gray-600">Luni - Vineri 9:00 - 18:00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Explorează Categoriile</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              De la corturi și saci de dormit până la cutite și echipament de alpinism -
              tot ce ai nevoie pentru aventura ta.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.slice(0, 12).map((category) => (
              <Link key={category.id} to={`/catalog?category=${category.slug}`}>
                <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-gray-200 h-full">
                  <CardContent className="p-6 text-center">
                    <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center group-hover:from-green-600 group-hover:to-green-700 transition-all duration-300">
                      <Mountain className="h-8 w-8 text-green-700 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-semibold text-sm text-gray-900 mb-1 group-hover:text-green-700 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-xs text-gray-500">{category.count} produse</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">Produse Recomandate</h2>
              <p className="text-gray-600">Cele mai populare produse ale sezonului</p>
            </div>
            <Button variant="outline" className="hidden md:block" asChild>
              <Link to="/catalog">
                Vezi Toate
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals Banner */}
      <section className="py-16 bg-gradient-to-r from-green-700 to-green-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-4">Produse Noi</h2>
              <p className="text-green-100 mb-6">
                Descoperă cele mai noi adăugări în colecția noastră.
                Echipamente de înaltă calitate pentru pasionații de aventură.
              </p>
              <Button size="lg" variant="secondary" className="bg-white text-green-700 hover:bg-gray-100" asChild>
                <Link to="/catalog?filter=nou">
                  Explorează Produsele Noi
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {newArrivals.map((product) => (
                <div key={product.id} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-colors">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                  <h3 className="text-sm font-semibold line-clamp-2">{product.name}</h3>
                  <p className="text-lg font-bold mt-1">{product.price.toFixed(2)} Lei</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sale Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">Oferte Speciale</h2>
              <p className="text-gray-600">Economisește pnă la 50% la produsele selectate</p>
            </div>
            <Button variant="outline" className="hidden md:block" asChild>
              <Link to="/catalog?filter=sale">
                Vezi Toate Ofertele
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {saleProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gradient-to-br from-green-800 to-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Abonează-te la Newsletter</h2>
          <p className="text-green-100 mb-8 max-w-xl mx-auto">
            Primeste oferte exclusive, noutăți și sfaturi pentru aventură.
          </p>
          <form className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Adresa ta de email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
            />
            <Button size="lg" className="bg-white text-green-700 hover:bg-gray-100">
              Abonează-te
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
