import { FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined } from 'react-icons/fa';
import { motion } from 'framer-motion';

const PropertyCard = ({ property, onViewDetails }) => {
  const { title, price, priceGHS, location, type, image, beds, baths, size, status } = property;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="glass-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
    >
      {/* Image container with zoom effect */}
      <div className="relative h-64 w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        {/* Status Badge */}
        <span className="absolute top-4 left-4 bg-brand-teal text-white text-xs font-semibold uppercase tracking-widest py-1.5 px-3 rounded shadow">
          {status}
        </span>
        {/* Type Badge */}
        <span className="absolute top-4 right-4 bg-brand-orange text-white text-xs font-semibold uppercase tracking-widest py-1.5 px-3 rounded shadow">
          {type}
        </span>
      </div>

      {/* Info Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Location */}
        <div className="flex items-center gap-2 text-xs text-brand-slate/75 mb-2.5 font-medium">
          <FaMapMarkerAlt className="text-brand-orange flex-shrink-0" />
          <span>{location}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-brand-dark mb-3 leading-snug line-clamp-1 group-hover:text-brand-teal transition-colors duration-300">
          {title}
        </h3>

        {/* Price Tag */}
        <div className="mb-4">
          <div className="text-xl font-extrabold text-brand-teal">{price}</div>
          <div className="text-xs text-brand-slate/60 font-semibold">{priceGHS}</div>
        </div>

        {/* Technical Specs (Beds, Baths, Area) */}
        {type !== 'Plots' && type !== 'Commercial' ? (
          <div className="grid grid-cols-3 gap-2 py-3.5 border-y border-gray-100 mb-6 text-xs text-brand-slate/85 font-medium">
            <div className="flex items-center gap-1.5 justify-center">
              <FaBed className="text-brand-teal" size={14} />
              <span>{beds} Bed{beds > 1 ? 's' : ''}</span>
            </div>
            <div className="flex items-center gap-1.5 justify-center">
              <FaBath className="text-brand-teal" size={13} />
              <span>{baths} Bath{baths > 1 ? 's' : ''}</span>
            </div>
            <div className="flex items-center gap-1.5 justify-center">
              <FaRulerCombined className="text-brand-teal" size={12} />
              <span>{size}</span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 py-3.5 border-y border-gray-100 mb-6 text-xs text-brand-slate/85 font-medium justify-center">
            <FaRulerCombined className="text-brand-teal" size={14} />
            <span>Size: {size}</span>
            <span className="text-gray-300 mx-2">|</span>
            <span className="text-brand-teal font-semibold">Authentic Deeds Vetted</span>
          </div>
        )}

        {/* Details CTA Button */}
        <button
          onClick={() => onViewDetails(property)}
          className="w-full text-center py-3 rounded-lg border-2 border-brand-teal text-brand-teal font-semibold text-sm transition-all duration-300 hover:bg-brand-teal hover:text-white mt-auto hover:shadow-lg hover:shadow-brand-teal/10"
        >
          View Details
        </button>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
