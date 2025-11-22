import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <Card
      className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl border-gray-200"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges */}
      <div className="absolute top-2 left-2 z-10 flex flex-col gap-2">
        {discount > 0 && (
          <Badge className="bg-red-500 hover:bg-red-600">
            -{discount}%
          </Badge>
        )}
        {!product.inStock && (
          <Badge variant="destructive">Stoc Epuizat</Badge>
        )}
      </div>

      {/* Wishlist Button */}
      <Button
        size="icon"
        variant="ghost"
        className="absolute top-2 right-2 z-10 bg-white/90 hover:bg-white"
        onClick={() => setIsWishlisted(!isWishlisted)}
      >
        <Heart
          className={`h-5 w-5 transition-colors ${
            isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'
          }`}
        />
      </Button>

      {/* Image */}
      <Link to={`/product/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {isHovered && product.images && product.images[1] && (
            <img
              src={product.images[1]}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
            />
          )}
        </div>
      </Link>

      <CardContent className="p-4">
        {/* Brand */}
        <p className="text-xs text-green-600 font-medium mb-1">{product.brand}</p>

        {/* Title */}
        <Link to={`/product/${product.slug}`}>
          <h3 className="text-sm font-semibold line-clamp-2 mb-2 hover:text-green-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(product.rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-green-700">
            {product.price.toFixed(2)} Lei
          </span>
          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through">
              {product.oldPrice.toFixed(2)} Lei
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full bg-green-600 hover:bg-green-700 transition-colors"
          disabled={!product.inStock}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {product.inStock ? 'Adaugă în Coș' : 'Stoc Epuizat'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
