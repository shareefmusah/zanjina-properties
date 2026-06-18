import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaChevronRight } from 'react-icons/fa';

const Hero = () => {
  return (
    <div className="relative h-[95vh] md:h-screen w-full flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Image with elegant overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80')` 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-transparent" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full flex flex-col items-start pt-16">
        
        {/* Subtag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mb-6"
        >
          <span className="w-1.5 h-6 bg-brand-orange rounded-full"></span>
          <span className="text-brand-orange uppercase text-xs md:text-sm tracking-[0.3em] font-bold">
            Zanjina Properties & Agency
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white text-4xl sm:text-5xl md:text-7xl font-extrabold max-w-3xl leading-[1.15] mb-6 tracking-tight"
        >
          Your Trusted <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">Real Estate</span> Partner in Tamale
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-300 text-lg md:text-xl font-light max-w-2xl leading-relaxed mb-10"
        >
          Providing authentic & genuine documentation. Buy, sell, and rent land plots, houses, and commercial structures in Northern Ghana with total confidence.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <Link
            to="/properties"
            className="w-full sm:w-auto btn-secondary text-sm uppercase tracking-wider font-semibold py-4 px-8 rounded-lg shadow-lg hover:shadow-brand-orange/30 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
          >
            Explore Properties
            <FaChevronRight size={12} />
          </Link>

          <Link
            to="/contact"
            className="w-full sm:w-auto btn-outline-white text-sm uppercase tracking-wider font-semibold py-3.5 px-8 rounded-lg transform hover:-translate-y-1 transition-all duration-300"
          >
            Contact Us
          </Link>
        </motion.div>

        {/* Quick Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-white/10 pt-10 mt-16 w-full max-w-4xl"
        >
          <div>
            <div className="text-white text-xl md:text-2xl font-bold">100%</div>
            <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-medium">Authentic Documents</div>
          </div>
          <div>
            <div className="text-white text-xl md:text-2xl font-bold">50+ Acres</div>
            <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-medium">Plots Developed</div>
          </div>
          <div>
            <div className="text-white text-xl md:text-2xl font-bold">Tamale</div>
            <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-medium">Local Area Experts</div>
          </div>
          <div>
            <div className="text-white text-xl md:text-2xl font-bold">Litigation-Free</div>
            <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-medium">Assured Guarantee</div>
          </div>
        </motion.div>

      </div>

      {/* Modern floating mouse scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <span className="w-1.5 h-1.5 bg-brand-orange rounded-full"></span>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
