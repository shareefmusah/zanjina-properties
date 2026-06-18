import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { properties } from '../data/properties';
import PropertyCard from '../components/PropertyCard';
import PropertyDetailsModal from '../components/PropertyDetailsModal';
import { FaSearch, FaFilter, FaRegFolderOpen } from 'react-icons/fa';

const Properties = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Available filters
  const categories = ['All', 'Houses', 'Plots', 'Rentals', 'Commercial'];

  // Filter and Search Logic
  const filteredProperties = properties.filter((property) => {
    const matchesCategory = selectedCategory === 'All' || property.type === selectedCategory;
    
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      property.title.toLowerCase().includes(query) ||
      property.location.toLowerCase().includes(query) ||
      property.description.toLowerCase().includes(query) ||
      property.features.some(feat => feat.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 bg-brand-gray min-h-screen">
      
      {/* Page Header Banner */}
      <section className="bg-brand-teal text-white py-16 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-orange/5 blur-3xl rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between relative z-10 gap-6">
          <div>
            <span className="text-brand-orange text-xs md:text-sm font-semibold uppercase tracking-[0.25em] block mb-2">
              Browse Listings
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white">
              Property Portfolio
            </h1>
          </div>
          <p className="text-gray-300 font-light text-sm md:text-base max-w-md md:text-right">
            Authentic, surveyed lands and structures in Tamale. All document bundles are pre-verified for litigation-free transaction closure.
          </p>
        </div>
      </section>

      {/* Filter and Search Controls */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 mb-8">
        <div className="glass-card p-6 rounded-2xl border border-gray-200/50 shadow-sm flex flex-col lg:flex-row gap-6 items-center justify-between">
          
          {/* Search Input */}
          <div className="relative w-full lg:max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-brand-teal">
              <FaSearch size={14} />
            </span>
            <input
              type="text"
              placeholder="Search title, neighborhood, or features..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white text-brand-dark border border-gray-200/70 rounded-xl font-medium placeholder-gray-400 focus:outline-none focus:border-brand-teal transition-colors text-sm shadow-inner"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-xs font-semibold text-brand-orange hover:text-brand-orangeHover"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2 w-full lg:w-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-slate/60 flex items-center gap-1 mr-2">
              <FaFilter size={10} className="text-brand-teal" /> Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4.5 py-2 rounded-lg text-xs md:text-sm font-semibold tracking-wide transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-brand-teal text-white shadow-md'
                    : 'bg-white text-brand-dark border border-gray-200/50 hover:bg-brand-teal/5 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Search Result Counter */}
        <div className="flex items-center justify-between mt-6 px-2 text-xs font-semibold text-brand-slate/75 uppercase tracking-widest">
          <span>Viewing: {selectedCategory} Listings</span>
          <span>Found: {filteredProperties.length} Properties</span>
        </div>
      </section>

      {/* Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-24">
        {filteredProperties.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProperties.map((property) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={property.id}
                >
                  <PropertyCard
                    property={property}
                    onViewDetails={(prop) => setSelectedProperty(prop)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Empty Search Results UI */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card rounded-2xl py-20 px-4 text-center max-w-md mx-auto border border-gray-200/40 flex flex-col items-center justify-center space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-brand-teal/5 flex items-center justify-center text-brand-teal">
              <FaRegFolderOpen size={30} />
            </div>
            <h3 className="text-xl font-bold text-brand-dark">No Listings Match Your Search</h3>
            <p className="text-brand-slate/75 font-light text-sm max-w-xs leading-relaxed">
              We couldn't find any listings matching your parameters. Try modifying your search keywords or clearing your active category filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="btn-primary text-xs uppercase tracking-wider py-2.5 px-6 rounded-md shadow-md"
            >
              Reset Search & Filters
            </button>
          </motion.div>
        )}
      </section>

      {/* Property Details Modal Popup */}
      <AnimatePresence>
        {selectedProperty && (
          <PropertyDetailsModal
            property={selectedProperty}
            onClose={() => setSelectedProperty(null)}
          />
        )}
      </AnimatePresence>

    </div>
  );
};

export default Properties;
