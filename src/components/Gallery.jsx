import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery = () => {
  const [filter, setFilter] = useState('All');

  const galleryItems = [
    {
      id: 1,
      category: 'Houses',
      title: 'Luxury 4-Bedroom Villa',
      location: 'Airport Residential, Tamale',
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
      size: 'large' // for masonry variety
    },
    {
      id: 2,
      category: 'Land Plots',
      title: 'Surveyed Demarcated Plots',
      location: 'Fuo Residential, Tamale',
      img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
      size: 'medium'
    },
    {
      id: 3,
      category: 'Commercial Buildings',
      title: 'Modern Retail Complex',
      location: 'Central Market St., Tamale',
      img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
      size: 'medium'
    },
    {
      id: 4,
      category: 'Rentals',
      title: 'Furnished Executive Room',
      location: 'Vittin, Tamale',
      img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
      size: 'large'
    },
    {
      id: 5,
      category: 'Houses',
      title: 'Modern 3-Bedroom Family Home',
      location: 'Jisonayili, Tamale',
      img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
      size: 'medium'
    },
    {
      id: 6,
      category: 'Commercial Buildings',
      title: 'Premium Corporate Offices',
      location: 'Airport Road, Tamale',
      img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
      size: 'large'
    },
    {
      id: 7,
      category: 'Land Plots',
      title: '5-Acre Development Estate',
      location: 'Kamina Outer Bypass, Tamale',
      img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80',
      size: 'medium'
    },
    {
      id: 8,
      category: 'Rentals',
      title: 'Modern 1-Bedroom Studio',
      location: 'Fuo, Tamale',
      img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
      size: 'medium'
    }
  ];

  const categories = ['All', 'Houses', 'Land Plots', 'Commercial Buildings', 'Rentals'];

  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <section className="py-24 px-4 md:px-8 bg-brand-gray border-b border-gray-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-orange text-xs md:text-sm font-semibold uppercase tracking-[0.25em] block mb-3">
            Visual Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-4">
            Our Property Gallery
          </h2>
          <p className="text-brand-slate/75 font-light text-sm md:text-base">
            Explore photos of genuine building constructions, litigation-free land acquisitions, commercial hubs, and modern rooms managed by our agency in Tamale.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-medium tracking-wide transition-all duration-300 ${
                filter === cat
                  ? 'bg-brand-teal text-white shadow-md'
                  : 'bg-white text-brand-dark hover:bg-brand-teal/5 border border-gray-200/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid with Framer Motion AnimatePresence */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="break-inside-avoid relative rounded-xl overflow-hidden group shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                {/* Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Cover Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 rounded-xl">
                  <span className="text-brand-orange text-[10px] uppercase font-bold tracking-widest mb-1.5 block">
                    {item.category}
                  </span>
                  <h3 className="text-white font-bold text-base leading-snug mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-xs font-light">
                    {item.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Gallery;
