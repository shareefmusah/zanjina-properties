import { motion } from 'framer-motion';

const Services = () => {
  const serviceList = [
    {
      id: 1,
      title: "Buy Plots",
      desc: "Invest in litigation-free, properly demarcated residential and commercial land plots in premium Tamale expansion areas.",
      icon: (
        <svg className="w-10 h-10 text-brand-teal" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.446 8.561-4.282A2.25 2.25 0 0 0 22.5 16.36V7.5a2.25 2.25 0 0 0-1.097-1.95L12.92.733a2.25 2.25 0 0 0-2.22 0L2.14 5.55A2.25 2.25 0 0 0 1.5 7.5v8.859a2.25 2.25 0 0 0 1.055 1.916l8.562 4.282a2.25 2.25 0 0 0 1.886 0ZM3.75 9h16.5M3.75 13.5h16.5M3.75 18h16.5" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Sell Plots",
      desc: "Unlock the value of your land properties. We offer direct buyers and handle complete surveying and registration transfer processing.",
      icon: (
        <svg className="w-10 h-10 text-brand-teal" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125v-9M10.125 2.25h.375a9 9 0 0 1 9 9v.375M10.125 2.25A3.375 3.375 0 0 1 13.5 5.625v1.5c0 .621.504 1.125 1.125 1.125h1.5a3.375 3.375 0 0 1 3.375 3.375M9 15l2.25 2.25L15 12" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Sell Houses",
      desc: "Listing and marketing services for luxury family homes and contemporary apartments. Fast closing with vetted legal handovers.",
      icon: (
        <svg className="w-10 h-10 text-brand-teal" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3.75h.008v.008h-.008V3.75Z" />
        </svg>
      )
    },
    {
      id: 4,
      title: "Rent Rooms",
      desc: "Cozy self-contained single-room studios, executive double-bedroom flats, and student suites available across secure environments.",
      icon: (
        <svg className="w-10 h-10 text-brand-teal" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
        </svg>
      )
    },
    {
      id: 5,
      title: "Rent Stores",
      desc: "Prime retail outlets, street-facing commercial stores, and market stalls in heavy foot-traffic sectors of Tamale.",
      icon: (
        <svg className="w-10 h-10 text-brand-teal" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39-7.5 1.25-5A1.5 1.5 0 0 0 20.03 6.75H3.97a1.5 1.5 0 0 0-1.46 1.75l1.25 5m16.28 0H2.72M9 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21H9Z" />
        </svg>
      )
    },
    {
      id: 6,
      title: "Office Spaces",
      desc: "Corporate headquarters and executive office block floor spaces fitted with backup generator utility setups and robust parking areas.",
      icon: (
        <svg className="w-10 h-10 text-brand-teal" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6h1.5m-1.5 3h1.5m-1.5 3h1.5M9 16.5h1.5m3 0h1.5" />
        </svg>
      )
    },
    {
      id: 7,
      title: "Warehouses",
      desc: "Heavy industrial warehouse structures fitted for logistics distribution, wholesale depots, and secure agricultural crop storage.",
      icon: (
        <svg className="w-10 h-10 text-brand-teal" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5v11.25m-18-11.25v11.25m18-11.25L12 3m9 4.5-9 4.5m-9-4.5L12 3m-9 4.5 9 4.5m0 0v11.25m0-11.25L3 12m9 0 9-4.5M3 12v6.75A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V12" />
        </svg>
      )
    }
  ];

  // Container variants for staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section id="services" className="bg-brand-gray scroll-mt-20 py-24 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-orange text-xs md:text-sm font-semibold uppercase tracking-[0.25em] block mb-3">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-4">
            Professional Real Estate Services
          </h2>
          <p className="text-brand-slate/75 font-light text-sm md:text-base">
            Providing high-quality property matching and genuine land brokerage solutions. We manage all surveys, registrations, and legal validation protocols.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {serviceList.map((service, index) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className={`glass-card p-8 rounded-xl transition-all duration-300 relative group overflow-hidden border-2 border-transparent hover:border-brand-orange/15 shadow-sm hover:shadow-md ${
                index === serviceList.length - 1 ? 'sm:col-span-2 lg:col-span-1 xl:col-span-1 mx-auto w-full sm:max-w-md lg:max-w-none' : ''
              }`}
            >
              {/* Top Accent line */}
              <span className="absolute top-0 left-0 w-full h-[3px] bg-brand-teal scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></span>
              
              {/* Icon Container with hover swap background */}
              <div className="w-16 h-16 rounded-lg bg-brand-teal/5 flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-all duration-300">
                <div className="group-hover:scale-110 transition-transform duration-300 group-hover:text-white">
                  {service.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-brand-dark mb-3 group-hover:text-brand-teal transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-brand-slate/80 text-xs md:text-sm font-light leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
