import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Grid3x3, List, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../components/ui/sheet';
import { Slider } from '../components/ui/slider';
import ProductCard from '../components/ProductCard';
import { products, categories, brands } from '../mock/mockData';

const CatalogPage = () => {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [showInStock, setShowInStock] = useState(false);
  
  // Get URL params for empty state message
  const categoryParam = searchParams.get('category');
  const searchParam = searchParams.get('search');
  const filterParam = searchParams.get('filter');

  // Filter products based on URL params and filters
  useEffect(() => {
    let filtered = [...products];
    let hasActiveFilters = false;

    // Filter by category from URL
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      filtered = filtered.filter(p => p.categorySlug === categoryParam);
      hasActiveFilters = true;
    }

    // Filter by search query
    const searchParam = searchParams.get('search');
    if (searchParam) {
      const query = searchParam.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query)
      );
      hasActiveFilters = true;
    }

    // Filter by sale
    const filterParam = searchParams.get('filter');
    if (filterParam === 'sale') {
      filtered = filtered.filter(p => p.oldPrice);
      hasActiveFilters = true;
    } else if (filterParam === 'nou') {
      // For demo, show last 4 products as new
      const newProductIds = products.slice(-4).map(p => p.id);
      filtered = filtered.filter(p => newProductIds.includes(p.id));
      hasActiveFilters = true;
    }

    // Apply selected category filters
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(p => selectedCategories.includes(p.categorySlug));
    }

    // Apply brand filters
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(p => selectedBrands.includes(p.brand));
    }

    // Apply price range filter
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Apply stock filter
    if (showInStock) {
      filtered = filtered.filter(p => p.inStock);
    }

    // Sort products
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  }, [searchParams, selectedCategories, selectedBrands, priceRange, showInStock, sortBy]);

  const handleCategoryChange = (slug) => {
    setSelectedCategories(prev =>
      prev.includes(slug) ? prev.filter(c => c !== slug) : [...prev, slug]
    );
  };

  const handleBrandChange = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Preț</h3>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          max={2000}
          step={50}
          className="mb-2"
        />
        <div className="flex justify-between text-sm text-gray-600">
          <span>{priceRange[0]} Lei</span>
          <span>{priceRange[1]} Lei</span>
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Categorii</h3>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {categories.slice(0, 10).map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={`cat-${category.id}`}
                checked={selectedCategories.includes(category.slug)}
                onCheckedChange={() => handleCategoryChange(category.slug)}
              />
              <Label
                htmlFor={`cat-${category.id}`}
                className="text-sm cursor-pointer flex-1"
              >
                {category.name} ({category.count})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Brand-uri</h3>
        <div className="space-y-2">
          {brands.slice(0, 8).map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => handleBrandChange(brand)}
              />
              <Label htmlFor={`brand-${brand}`} className="text-sm cursor-pointer">
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Stock Filter */}
      <div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="in-stock"
            checked={showInStock}
            onCheckedChange={setShowInStock}
          />
          <Label htmlFor="in-stock" className="text-sm cursor-pointer">
            Doar produse în stoc
          </Label>
        </div>
      </div>

      {/* Reset Filters */}
      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setSelectedCategories([]);
          setSelectedBrands([]);
          setPriceRange([0, 2000]);
          setShowInStock(false);
        }}
      >
        Resetează Filtrele
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {searchParams.get('category')
              ? categories.find(c => c.slug === searchParams.get('category'))?.name
              : searchParams.get('filter') === 'sale'
              ? 'Oferte Speciale'
              : searchParams.get('filter') === 'nou'
              ? 'Produse Noi'
              : 'Catalog Produse'}
          </h1>
          <p className="text-gray-600">
            {filteredProducts.length} produse găsite
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block bg-white rounded-lg p-6 h-fit sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Filtrare</h2>
              <SlidersHorizontal className="h-5 w-5 text-gray-500" />
            </div>
            <FilterSidebar />
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Toolbar */}
            <div className="bg-white rounded-lg p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {/* Mobile Filter */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden">
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      Filtrare
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle>Filtrare Produse</SheetTitle>
                      <SheetDescription>
                        Personalizează rezultatele căutării
                      </SheetDescription>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterSidebar />
                    </div>
                  </SheetContent>
                </Sheet>

                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sortează după" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Implicit</SelectItem>
                    <SelectItem value="price-asc">Preț: Crescator</SelectItem>
                    <SelectItem value="price-desc">Preț: Descrescator</SelectItem>
                    <SelectItem value="name-asc">Nume: A-Z</SelectItem>
                    <SelectItem value="rating">Cel mai bine cotat</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* View Mode */}
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div
                className={`grid gap-6 ${
                  viewMode === 'grid'
                    ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                    : 'grid-cols-1'
                }`}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg p-12 text-center">
                <div className="max-w-md mx-auto">
                  <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Nu am găsit produse în această categorie
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {categoryParam 
                      ? 'Această categorie este în curs de completare. Verifică celelalte categorii sau explorează toate produsele.'
                      : 'Încearcă să ajustezi filtrele sau explorează toate produsele disponibile.'}
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Button
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => {
                        window.location.href = '/catalog';
                      }}
                    >
                      Vezi Toate Produsele
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedCategories([]);
                        setSelectedBrands([]);
                        setPriceRange([0, 2000]);
                        setShowInStock(false);
                      }}
                    >
                      Resetează Filtrele
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CatalogPage;
