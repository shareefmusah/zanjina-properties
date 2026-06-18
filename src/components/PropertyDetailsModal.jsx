import { useState, useEffect } from 'react';
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaTimes, FaChevronLeft, FaChevronRight, FaCheckCircle } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const PropertyDetailsModal = ({ property, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Prevent scroll behind modal
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!property) return null;

  const { title, price, priceGHS, location, type, description, features, gallery, beds, baths, size, status } = property;
  const phoneNumber = "+233246859298";
  const whatsappNumber = "233246859298";
  const whatsappMsg = encodeURIComponent(
    `Hello Zanjina Properties & Agency, I am writing to inquire about "${title}" in "${location}" listed for ${price} (${priceGHS}). Please send me more details.`
  );

  const handlePrevImg = () => {
    setActiveImageIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNextImg = () => {
    setActiveImageIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark overlay backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-brand-dark/75 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative z-10 flex flex-col md:flex-row border border-white/20"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-brand-dark/60 text-white hover:bg-brand-orange p-2.5 rounded-full transition-colors duration-300 z-30 focus:outline-none"
          aria-label="Close modal"
        >
          <FaTimes size={16} />
        </button>

        {/* Left Section: Gallery (Full width on mobile, 50% on desktop) */}
        <div className="w-full md:w-1/2 relative bg-brand-dark flex flex-col justify-center min-h-[300px] md:min-h-0">
          {/* Main Display Image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden flex items-center justify-center">
            <img
              src={gallery[activeImageIndex]}
              alt={`${title} view ${activeImageIndex + 1}`}
              className="w-full h-full object-cover"
            />
            
            {/* Gallery Slide Navigations */}
            {gallery.length > 1 && (
              <>
                <button
                  onClick={handlePrevImg}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/10 text-white hover:bg-brand-orange p-2.5 rounded-full transition-all duration-300 backdrop-blur-sm"
                >
                  <FaChevronLeft size={12} />
                </button>
                <button
                  onClick={handleNextImg}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/10 text-white hover:bg-brand-orange p-2.5 rounded-full transition-all duration-300 backdrop-blur-sm"
                >
                  <FaChevronRight size={12} />
                </button>
              </>
            )}

            {/* Badges */}
            <span className="absolute bottom-4 left-4 bg-brand-teal text-white text-xs font-semibold py-1 px-3.5 rounded shadow-md">
              {status}
            </span>
            <span className="absolute bottom-4 right-4 bg-brand-orange text-white text-xs font-semibold py-1 px-3.5 rounded shadow-md">
              {type}
            </span>
          </div>

          {/* Thumbnail list */}
          {gallery.length > 1 && (
            <div className="flex gap-2 p-4 bg-black/40 overflow-x-auto justify-center">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-14 h-10 rounded overflow-hidden border-2 transition-colors duration-300 flex-shrink-0 ${
                    idx === activeImageIndex ? 'border-brand-orange' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Section: Core specs & features (50% on desktop) */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
          <div>
            {/* Location Tag */}
            <div className="flex items-center gap-2 text-xs text-brand-orange font-bold uppercase tracking-wider mb-2">
              <FaMapMarkerAlt />
              <span>{location}</span>
            </div>

            {/* Title */}
            <h2 className="text-xl md:text-2xl font-bold text-brand-dark mb-4 leading-snug">
              {title}
            </h2>

            {/* Price section */}
            <div className="bg-brand-gray p-4 rounded-xl mb-5 flex justify-between items-center border border-gray-100">
              <div>
                <span className="text-[10px] text-brand-slate/50 font-bold uppercase tracking-widest block">Asking Price</span>
                <span className="text-2xl font-extrabold text-brand-teal">{price}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-brand-slate/50 font-bold uppercase tracking-widest block">Cedis Equivalent</span>
                <span className="text-sm font-semibold text-brand-slate/80">{priceGHS}</span>
              </div>
            </div>

            {/* Core Specs Grid */}
            <div className="grid grid-cols-3 gap-3 mb-6 bg-brand-teal/5 p-3 rounded-lg border border-brand-teal/10 text-xs font-semibold text-brand-dark">
              {type !== 'Plots' && type !== 'Commercial' ? (
                <>
                  <div className="flex flex-col items-center justify-center p-2 bg-white rounded shadow-sm">
                    <FaBed size={16} className="text-brand-teal mb-1" />
                    <span>{beds} Bed{beds > 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-2 bg-white rounded shadow-sm">
                    <FaBath size={15} className="text-brand-teal mb-1" />
                    <span>{baths} Bath{baths > 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-2 bg-white rounded shadow-sm">
                    <FaRulerCombined size={14} className="text-brand-teal mb-1" />
                    <span>{size}</span>
                  </div>
                </>
              ) : (
                <div className="col-span-3 flex items-center justify-center gap-4 py-1.5 font-medium">
                  <div className="flex items-center gap-1.5">
                    <FaRulerCombined size={14} className="text-brand-teal" />
                    <span className="font-bold text-brand-dark">Size: {size}</span>
                  </div>
                  <span className="text-gray-300">|</span>
                  <span className="text-brand-teal font-bold uppercase tracking-wider text-[10px]">Verified Genuine Title</span>
                </div>
              )}
            </div>

            {/* Description */}
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-dark mb-2">
              Property Description
            </h4>
            <p className="text-brand-slate/85 font-light text-xs md:text-sm leading-relaxed mb-6">
              {description}
            </p>

            {/* Features list */}
            {features && features.length > 0 && (
              <div className="mb-8">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-dark mb-3">
                  Key Features & Advantages
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-slate/90">
                  {features.map((feat, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <FaCheckCircle className="text-brand-teal flex-shrink-0" size={12} />
                      <span className="font-light">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
            <a
              href={`tel:${phoneNumber}`}
              className="btn-primary w-full text-xs uppercase font-bold tracking-wider py-3 flex items-center justify-center gap-2 rounded-lg"
            >
              <FaPhoneAlt size={12} />
              Call Agent
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full text-xs uppercase font-bold tracking-wider py-3 flex items-center justify-center gap-2 rounded-lg"
            >
              <FaWhatsapp size={14} />
              Inquire WhatsApp
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PropertyDetailsModal;
