import { motion } from 'framer-motion';
import { FaFileContract, FaUserCheck, FaBolt, FaRegSmile, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

// Import Home components
import Hero from '../components/Hero';
import Services from '../components/Services';
import FeaturedProperties from '../components/FeaturedProperties';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import ContactCTA from '../components/ContactCTA';

const Home = () => {
  const whyChooseUsData = [
    {
      id: 1,
      title: "Authentic Documentation",
      desc: "We prioritize security by vetting all title deeds, indentures, and land survey demarcations at the Lands Commission. 100% litigation-free.",
      icon: <FaFileContract className="text-brand-orange" size={28} />
    },
    {
      id: 2,
      title: "Trusted Property Experts",
      desc: "Our agents possess unmatched local expertise in the Tamale real estate market, helping you identify prime high-growth zones.",
      icon: <FaUserCheck className="text-brand-orange" size={28} />
    },
    {
      id: 3,
      title: "Fast Transactions",
      desc: "From negotiations to paperwork finalization, our streamlined approach ensures you secure ownership transfers rapidly and legally.",
      icon: <FaBolt className="text-brand-orange" size={28} />
    },
    {
      id: 4,
      title: "Customer Satisfaction",
      desc: "We stand by our clients at every step, offering guidance and absolute price transparency with no hidden brokerage fees.",
      icon: <FaRegSmile className="text-brand-orange" size={28} />
    }
  ];

  const stats = [
    { number: "100%", label: "Genuine Titles" },
    { number: "180+", label: "Deals Vetted" },
    { number: "12+", label: "Tamale Zones" },
    { number: "500+", label: "Clients Served" }
  ];

  return (
    <div className="overflow-hidden">
      {/* 1. Hero Banner */}
      <Hero />

      {/* 2. Services Section */}
      <Services />

      {/* 3. Featured Listings */}
      <FeaturedProperties />

      {/* 4. Why Choose Us Section */}
      <section className="py-24 px-4 md:px-8 bg-brand-gray border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Content & Counters */}
            <div className="lg:col-span-5 flex flex-col space-y-6">
              <div>
                <span className="text-brand-orange text-xs md:text-sm font-semibold uppercase tracking-[0.25em] block mb-3">
                  Our Guarantee
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-4 leading-tight">
                  Why Choose Zanjina Properties?
                </h2>
                <p className="text-brand-slate/85 font-light text-sm md:text-base leading-relaxed">
                  We are founded on the principle of providing authentic, litigation-free documentation for all properties. In Ghana's property market, security is everything. We ensure that you invest your hard-earned money with peace of mind.
                </p>
              </div>

              {/* Stats Counters Grid */}
              <div className="grid grid-cols-2 gap-6 pt-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white p-5 rounded-xl border border-gray-200/50 shadow-sm text-center"
                  >
                    <div className="text-2xl md:text-3xl font-extrabold text-brand-teal mb-1">
                      {stat.number}
                    </div>
                    <div className="text-[10px] md:text-xs text-brand-slate/60 font-bold uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-brand-teal hover:text-brand-orange font-semibold text-sm uppercase tracking-wider transition-colors duration-300 group"
                >
                  Learn More About Our Mission
                  <FaArrowRight className="transform group-hover:translate-x-1 transition-transform duration-300" size={12} />
                </Link>
              </div>
            </div>

            {/* Right side: Feature Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyChooseUsData.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col space-y-4"
                >
                  <div className="w-14 h-14 rounded-full bg-brand-orange/5 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold text-brand-dark">
                    {item.title}
                  </h3>
                  <p className="text-brand-slate/80 text-xs md:text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 5. Property Gallery */}
      <Gallery />

      {/* 6. Testimonials */}
      <Testimonials />

      {/* 7. Contact CTA */}
      <ContactCTA />
    </div>
  );
};

export default Home;
