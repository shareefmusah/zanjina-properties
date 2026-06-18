import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ContactCTA = () => {
  const phoneNumber = "+233246859298";
  const whatsappNumber = "233246859298";
  const whatsappMessage = encodeURIComponent("Hello Zanjina Properties & Agency, I am interested in inquiring about properties in Tamale.");

  return (
    <section className="bg-brand-teal text-white relative overflow-hidden py-24 px-4 md:px-8">
      {/* Decorative abstract elements */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-brand-tealLight/10 blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-brand-orange/5 blur-3xl -translate-x-1/3 translate-y-1/3" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-brand-orange font-semibold text-xs md:text-sm uppercase tracking-[0.25em] block mb-3"
        >
          Get In Touch
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-white text-3xl md:text-5xl font-extrabold mb-6 leading-tight"
        >
          Ready To Find Your Next Property?
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-gray-200 text-base md:text-lg mb-10 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Whether you are looking to purchase a litigation-free plot, rent a corporate office, or buy a luxury family home in Tamale, our team handles all genuine documentation to protect your investment.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <a
            href={`tel:${phoneNumber}`}
            className="w-full sm:w-auto btn-secondary text-sm uppercase tracking-wider py-4 px-8 font-semibold flex items-center justify-center gap-2.5 rounded-lg hover:shadow-brand-orange/30 transform hover:-translate-y-1 transition-all duration-300"
          >
            <FaPhoneAlt size={14} />
            Call Now
          </a>
          
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-transparent border-2 border-white/80 hover:border-white hover:bg-white hover:text-brand-teal text-white text-sm uppercase tracking-wider py-3.5 px-8 font-semibold flex items-center justify-center gap-2.5 rounded-lg transform hover:-translate-y-1 transition-all duration-300"
          >
            <FaWhatsapp size={16} />
            Send WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTA;
