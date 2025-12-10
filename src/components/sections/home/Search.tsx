'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Home, DollarSign, Bed, Filter } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_SEARCH = {
  title: 'Find Your Ideal Property',
  subtitle: 'Discover exceptional homes with our advanced search filters',
  searchPlaceholder: 'Enter location, neighborhood, or property ID',
  searchButton: 'Search Properties',
  filterTitle: 'Refine Your Search',
  propertyTypes: ['All Types', 'House', 'Apartment', 'Condo', 'Townhouse'],
  priceRanges: ['Any Price', '$0 - $500K', '$500K - $1M', '$1M - $2M', '$2M+'],
  bedrooms: ['Any Beds', '1 Bed', '2 Beds', '3 Beds', '4+ Beds'],
  locations: ['All Areas', 'Downtown', 'Suburbs', 'Waterfront', 'Historic District'],
  featuredFilters: ['New Listing', 'Price Reduced', 'Open House', 'Virtual Tour'],
} as const;

type SearchProps = Partial<typeof DEFAULT_SEARCH>;

export default function Search(props: SearchProps) {
  const config = { ...DEFAULT_SEARCH, ...props };
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('');
  const [selectedBeds, setSelectedBeds] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSearch = () => {
    // Search functionality would be implemented here
    console.log('Search triggered with:', {
      query: searchQuery,
      type: selectedType,
      price: selectedPrice,
      beds: selectedBeds,
      location: selectedLocation,
      filters: activeFilters,
    });
  };

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev =>
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedType('');
    setSelectedPrice('');
    setSelectedBeds('');
    setSelectedLocation('');
    setActiveFilters([]);
  };

  return (
    <section id="search" className="bg-background text-foreground py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span data-editable="title">{config.title}</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>
          </div>

          {/* Main Search Card */}
          <Card className="bg-card text-card-foreground shadow-lg border-border">
            <CardContent className="p-6 sm:p-8">
              {/* Primary Search Bar */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                  <Input
                    type="text"
                    placeholder={config.searchPlaceholder}
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 text-base bg-background border-input"
                    data-editable="searchPlaceholder"
                  />
                </div>
                <Button
                  onClick={handleSearch}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 font-semibold"
                >
                  <span data-editable="searchButton">{config.searchButton}</span>
                </Button>
              </div>

              {/* Quick Filters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Home className="h-4 w-4 text-primary" />
                    Property Type
                  </label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="bg-background border-input">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {config.propertyTypes.map((type, idx) => (
                        <SelectItem key={idx} value={type}>
                          <span data-editable={`propertyTypes[${idx}]`}>{type}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-primary" />
                    Price Range
                  </label>
                  <Select value={selectedPrice} onValueChange={setSelectedPrice}>
                    <SelectTrigger className="bg-background border-input">
                      <SelectValue placeholder="Select price" />
                    </SelectTrigger>
                    <SelectContent>
                      {config.priceRanges.map((range, idx) => (
                        <SelectItem key={idx} value={range}>
                          <span data-editable={`priceRanges[${idx}]`}>{range}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Bed className="h-4 w-4 text-primary" />
                    Bedrooms
                  </label>
                  <Select value={selectedBeds} onValueChange={setSelectedBeds}>
                    <SelectTrigger className="bg-background border-input">
                      <SelectValue placeholder="Select beds" />
                    </SelectTrigger>
                    <SelectContent>
                      {config.bedrooms.map((bed, idx) => (
                        <SelectItem key={idx} value={bed}>
                          <span data-editable={`bedrooms[${idx}]`}>{bed}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    Location
                  </label>
                  <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                    <SelectTrigger className="bg-background border-input">
                      <SelectValue placeholder="Select area" />
                    </SelectTrigger>
                    <SelectContent>
                      {config.locations.map((location, idx) => (
                        <SelectItem key={idx} value={location}>
                          <span data-editable={`locations[${idx}]`}>{location}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Advanced Filters Toggle */}
              <div className="border-t border-border pt-6">
                <Button
                  variant="ghost"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="text-primary hover:bg-accent hover:text-accent-foreground mb-4"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  <span data-editable="filterTitle">{config.filterTitle}</span>
                </Button>

                {/* Featured Filters */}
                {showAdvanced && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {config.featuredFilters.map((filter, idx) => (
                        <Badge
                          key={idx}
                          variant={activeFilters.includes(filter) ? 'default' : 'outline'}
                          className={`cursor-pointer transition-colors ${
                            activeFilters.includes(filter)
                              ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                              : 'bg-background text-foreground hover:bg-accent hover:text-accent-foreground'
                          }`}
                          onClick={() => toggleFilter(filter)}
                        >
                          <span data-editable={`featuredFilters[${idx}]`}>{filter}</span>
                        </Badge>
                      ))}
                    </div>

                    {/* Clear Filters */}
                    {(searchQuery ||
                      selectedType ||
                      selectedPrice ||
                      selectedBeds ||
                      selectedLocation ||
                      activeFilters.length > 0) && (
                      <Button
                        variant="outline"
                        onClick={clearFilters}
                        className="text-muted-foreground hover:text-foreground border-border"
                      >
                        Clear All Filters
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Active Filters Display */}
          {activeFilters.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {activeFilters.map((filter, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="bg-secondary text-secondary-foreground"
                >
                  {filter}
                  <button
                    onClick={() => toggleFilter(filter)}
                    className="ml-2 hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
