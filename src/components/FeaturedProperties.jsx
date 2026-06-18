import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { properties } from '../data/properties';
import PropertyCard from './PropertyCard';
import PropertyDetailsModal from './PropertyDetailsModal';

const FeaturedProperties = () => {
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Take the first 6 properties for featured section
  const featuredList = properties.slice(0, 6);

  return (
    <section className="py-24 px-4 md:px-8 bg-white border-b border-gray-50">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <span className="text-brand-orange text-xs md:text-sm font-semibold uppercase tracking-[0.25em] block mb-3">
              Curated Selection
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-4 md:mb-0">
              Featured Premium Listings
            </h2>
          </div>
          <Link
            to="/properties"
            className="text-brand-teal hover:text-brand-orange text-sm font-semibold uppercase tracking-wider transition-colors duration-300 flex items-center gap-1.5 mt-4 md:mt-0 group"
          >
            View All Properties
            <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Link>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredList.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onViewDetails={(prop) => setSelectedProperty(prop)}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <Link
            to="/properties"
            className="btn-outline text-sm uppercase tracking-wider py-3.5 px-8 rounded-lg shadow-md"
          >
            Browse Full Portfolio
          </Link>
        </div>

        {/* Animated Details Modal Popup */}
        <AnimatePresence>
          {selectedProperty && (
            <PropertyDetailsModal
              property={selectedProperty}
              onClose={() => setSelectedProperty(null)}
            />
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default FeaturedProperties;
