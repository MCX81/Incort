import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { Input } from '../components/ui/input';

const CartPage = () => {
  // Mock cart data - will be replaced with context/state management
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Briceag Victorinox Classic SD Red',
      image: 'https://images.unsplash.com/photo-1616277434249-1ea8218f973e?w=200&q=80',
      price: 99.00,
      quantity: 2,
      inStock: true
    },
    {
      id: 2,
      name: 'Cort Vango Pulsar Pro 300',
      image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=200&q=80',
      price: 1299.00,
      quantity: 1,
      inStock: true
    }
  ]);

  const [couponCode, setCouponCode] = useState('');

  const updateQuantity = (id, change) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 300 ? 0 : 29.99;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-md mx-auto text-center">
            <CardContent className="p-12">
              <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Coșul tău este gol</h2>
              <p className="text-gray-600 mb-6">
                Adaugă produse pentru a continua cumpărăturile.
              </p>
              <Button asChild className="bg-green-600 hover:bg-green-700">
                <Link to="/catalog">Explorează Produsele</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" className="mb-4" asChild>
            <Link to="/catalog">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Continua cumpărăturile
            </Link>
          </Button>
          <h1 className="text-4xl font-bold text-gray-900">Coșul de Cumpărături</h1>
          <p className="text-gray-600 mt-2">{cartItems.length} produse în coș</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    {/* Image */}
                    <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                          <p className="text-green-600 font-semibold">{item.price.toFixed(2)} Lei</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-5 w-5" />
                        </Button>
                      </div>

                      {/* Quantity */}
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">Cantitate:</span>
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="px-3 py-1 hover:bg-gray-100 transition-colors"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="px-4 py-1 font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="px-3 py-1 hover:bg-gray-100 transition-colors"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <span className="text-gray-600 ml-auto">
                          Subtotal: <span className="font-semibold text-gray-900">
                            {(item.price * item.quantity).toFixed(2)} Lei
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Sumar Comandă</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Coupon */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Cod Cupon
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Introdu codul"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button variant="outline">Aplică</Button>
                  </div>
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal:</span>
                    <span className="font-medium">{subtotal.toFixed(2)} Lei</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Transport:</span>
                    <span className="font-medium">
                      {shipping === 0 ? (
                        <span className="text-green-600">GRATUIT</span>
                      ) : (
                        `${shipping.toFixed(2)} Lei`
                      )}
                    </span>
                  </div>
                  {shipping > 0 && subtotal < 300 && (
                    <p className="text-xs text-green-600">
                      Mai adaugă {(300 - subtotal).toFixed(2)} Lei pentru transport gratuit!
                    </p>
                  )}
                  <Separator />
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total:</span>
                    <span>{total.toFixed(2)} Lei</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-3">
                <Button className="w-full bg-green-600 hover:bg-green-700" size="lg" asChild>
                  <Link to="/checkout">
                    Finalizează Comanda
                  </Link>
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/catalog">
                    Continua Cumpărăturile
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
