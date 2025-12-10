'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Grid, List, Map, SlidersHorizontal, Bed, Bath, Square, MapPin, Heart } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PROPERTY_LISTINGS = {
  title: 'All Properties',
  viewOptions: ['Grid View', 'List View', 'Map View'],
  sortOptions: ['Price: Low to High', 'Price: High to Low', 'Newest First', 'Square Footage'],
  properties: [
    {
      id: '1',
      title: 'Modern Downtown Penthouse',
      price: '$2,850,000',
      location: 'Downtown District',
      bedrooms: 3,
      bathrooms: 2,
      sqft: '2,400',
      imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
      imageAlt: 'Modern penthouse interior',
      featured: true,
    },
    {
      id: '2',
      title: 'Luxury Waterfront Villa',
      price: '$4,200,000',
      location: 'Waterfront Heights',
      bedrooms: 5,
      bathrooms: 4,
      sqft: '4,800',
      imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
      imageAlt: 'Waterfront villa exterior',
      featured: false,
    },
    {
      id: '3',
      title: 'Contemporary Family Home',
      price: '$1,650,000',
      location: 'Suburban Gardens',
      bedrooms: 4,
      bathrooms: 3,
      sqft: '3,200',
      imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
      imageAlt: 'Contemporary family home',
      featured: false,
    },
  ],
} as const;

type PropertyListingsProps = Partial<typeof DEFAULT_PROPERTY_LISTINGS>;

export default function Propertylistings(props: PropertyListingsProps) {
  const config = { ...DEFAULT_PROPERTY_LISTINGS, ...props };
  const navigate = useSmartNavigation();
  const [currentView, setCurrentView] = useState('Grid View');
  const [currentSort, setCurrentSort] = useState('Newest First');
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (propertyId: string) => {
    setFavorites(prev =>
      prev.includes(propertyId) ? prev.filter(id => id !== propertyId) : [...prev, propertyId]
    );
  };

  const getViewIcon = (view: string) => {
    switch (view) {
      case 'Grid View':
        return <Grid className="w-4 h-4" />;
      case 'List View':
        return <List className="w-4 h-4" />;
      case 'Map View':
        return <Map className="w-4 h-4" />;
      default:
        return <Grid className="w-4 h-4" />;
    }
  };

  return (
    <section id="property-listings" className="bg-background text-foreground py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
          <h1 className="text-4xl font-bold">
            <span data-editable="title">{config.title}</span>
          </h1>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* View Toggle */}
            <div className="flex bg-muted rounded-lg p-1">
              {config.viewOptions.map((view, idx) => (
                <Button
                  key={idx}
                  variant={currentView === view ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setCurrentView(view)}
                  className="flex items-center gap-2"
                >
                  {getViewIcon(view)}
                  <span data-editable={`viewOptions[${idx}]`} className="hidden sm:inline">
                    {view}
                  </span>
                </Button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
              <select
                value={currentSort}
                onChange={e => setCurrentSort(e.target.value)}
                className="bg-card text-card-foreground border border-border rounded-md px-3 py-2 text-sm"
              >
                {config.sortOptions.map((option, idx) => (
                  <option key={idx} value={option}>
                    <span data-editable={`sortOptions[${idx}]`}>{option}</span>
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <div
          className={`grid gap-8 ${
            currentView === 'List View'
              ? 'grid-cols-1'
              : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
          }`}
        >
          {config.properties.map((property, idx) => (
            <Card
              key={property.id}
              className="group overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative">
                <Image
                  src={property.imageUrl}
                  alt={property.imageAlt}
                  data-editable-src={`properties[${idx}].imageUrl`}
                  width={800}
                  height={600}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Favorite Button */}
                <Button
                  size="sm"
                  variant="secondary"
                  className="absolute top-4 right-4 p-2"
                  onClick={() => toggleFavorite(property.id)}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favorites.includes(property.id)
                        ? 'fill-destructive text-destructive'
                        : 'text-muted-foreground'
                    }`}
                  />
                </Button>

                {/* Featured Badge */}
                {property.featured && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    Featured
                  </Badge>
                )}
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Price & Location */}
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      <span data-editable={`properties[${idx}].title`}>{property.title}</span>
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">
                        <span data-editable={`properties[${idx}].price`}>{property.price}</span>
                      </span>
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span data-editable={`properties[${idx}].location`}>
                          {property.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Property Details */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground border-t pt-4">
                    <div className="flex items-center gap-1">
                      <Bed className="w-4 h-4" />
                      <span data-editable={`properties[${idx}].bedrooms`}>{property.bedrooms}</span>
                      <span>beds</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="w-4 h-4" />
                      <span data-editable={`properties[${idx}].bathrooms`}>
                        {property.bathrooms}
                      </span>
                      <span>baths</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Square className="w-4 h-4" />
                      <span data-editable={`properties[${idx}].sqft`}>{property.sqft}</span>
                      <span>sqft</span>
                    </div>
                  </div>

                  {/* View Details Button */}
                  <Button
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => navigate(`/property/${property.id}`)}
                  >
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Results Summary */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Showing {config.properties.length} of {config.properties.length} properties
          </p>
        </div>
      </div>
    </section>
  );
}
