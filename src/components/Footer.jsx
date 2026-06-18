import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleServicesClick = (e, targetId) => {
    // If on home, scroll to services
    const element = document.getElementById(targetId);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brand-dark text-gray-300 pt-16 pb-8 border-t border-brand-teal/20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Column 1: Company Brief */}
        <div className="flex flex-col space-y-4">
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-brand-orange"></span>
              <span className="font-extrabold text-2xl tracking-wider text-white">
                ZANJINA
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-brand-orange mt-0.5">
              Properties & Agency
            </span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed font-light">
            Providing authentic and genuine documentation for lands and properties. Your trusted real estate partner in Tamale, Ghana.
          </p>
          <div className="flex items-center space-x-3 pt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-brand-orange hover:text-white transition-all duration-300"
            >
              <FaFacebookF size={14} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-brand-orange hover:text-white transition-all duration-300"
            >
              <FaTwitter size={14} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-brand-orange hover:text-white transition-all duration-300"
            >
              <FaInstagram size={14} />
            </a>
            <a
              href="https://wa.me/233246859298"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-brand-orange hover:text-white transition-all duration-300"
            >
              <FaWhatsapp size={14} />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-6 relative pb-2 inline-block">
            Quick Links
            <span className="absolute bottom-0 left-0 w-8 h-[2px] bg-brand-orange"></span>
          </h3>
          <ul className="space-y-3.5 text-sm">
            <li>
              <Link to="/" className="hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 hover:translate-x-1 transform inline-block">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 hover:translate-x-1 transform inline-block">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/properties" className="hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 hover:translate-x-1 transform inline-block">
                Explore Properties
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 hover:translate-x-1 transform inline-block">
                Contact Form
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Services */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-6 relative pb-2 inline-block">
            Our Services
            <span className="absolute bottom-0 left-0 w-8 h-[2px] bg-brand-orange"></span>
          </h3>
          <ul className="space-y-3.5 text-sm">
            <li>
              <Link to="/#services" onClick={(e) => handleServicesClick(e, 'services')} className="hover:text-brand-orange transition-colors duration-300 hover:translate-x-1 transform inline-block">
                Buy & Sell Plots
              </Link>
            </li>
            <li>
              <Link to="/#services" onClick={(e) => handleServicesClick(e, 'services')} className="hover:text-brand-orange transition-colors duration-300 hover:translate-x-1 transform inline-block">
                Sell Houses
              </Link>
            </li>
            <li>
              <Link to="/#services" onClick={(e) => handleServicesClick(e, 'services')} className="hover:text-brand-orange transition-colors duration-300 hover:translate-x-1 transform inline-block">
                Rent Rooms & Stores
              </Link>
            </li>
            <li>
              <Link to="/#services" onClick={(e) => handleServicesClick(e, 'services')} className="hover:text-brand-orange transition-colors duration-300 hover:translate-x-1 transform inline-block">
                Office & Warehouse Spaces
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Info */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-6 relative pb-2 inline-block">
            Office Contacts
            <span className="absolute bottom-0 left-0 w-8 h-[2px] bg-brand-orange"></span>
          </h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-brand-orange mt-1 flex-shrink-0" size={15} />
              <span className="text-gray-400">
                Tamale, Northern Region, Ghana
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-brand-orange flex-shrink-0" size={14} />
              <a href="tel:+233246859298" className="hover:text-brand-orange transition-colors duration-300">
                +233 24 685 9298
              </a>
            </li>
            <li className="flex items-start gap-3">
              <FaEnvelope className="text-brand-orange mt-1 flex-shrink-0" size={14} />
              <a
                href="mailto:zanjinapropertiesagency@gmail.com"
                className="hover:text-brand-orange transition-colors duration-300 break-all"
              >
                zanjinapropertiesagency@gmail.com
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Copyright Area */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
        <p>© {currentYear} ZANJINA PROPERTIES & AGENCY. All Rights Reserved.</p>
        <p className="flex items-center gap-1">
          Designed with luxury standard for
          <span className="text-brand-orange font-semibold">Zanjina Properties</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
