import { motion } from 'framer-motion';
import { FaEye, FaBullseye, FaHandshake, FaAward, FaUserShield, FaSearchLocation } from 'react-icons/fa';

const About = () => {
  const coreValues = [
    {
      id: 1,
      title: "Authentic Integrity",
      desc: "We prioritize complete honesty and legal clarity, promising litigation-free, verified land packages above all.",
      icon: <FaUserShield className="text-brand-orange" size={24} />
    },
    {
      id: 2,
      title: "Local Excellence",
      desc: "Striving for perfection in property valuation, client representation, and transaction efficiency in the Northern region.",
      icon: <FaAward className="text-brand-orange" size={24} />
    },
    {
      id: 3,
      title: "Transparency First",
      desc: "Clear transaction records with zero hidden fees. We work directly with surveyors and the Lands Commission.",
      icon: <FaHandshake className="text-brand-orange" size={24} />
    },
    {
      id: 4,
      title: "Vetted Accuracy",
      desc: "Meticulous verification of land site plans, indentures, and zoning specifications before publishing.",
      icon: <FaSearchLocation className="text-brand-orange" size={24} />
    }
  ];

  const timelineEvents = [
    {
      year: "2018",
      title: "Company Foundation",
      desc: "Zanjina Properties & Agency was established in Tamale with a singular goal: addressing the local land litigation issues by providing authentic surveying and brokerage."
    },
    {
      year: "2020",
      title: "Land Registry Service Launch",
      desc: "We introduced dedicated land titles checking and indenture preparation partnerships to secure land transactions directly with traditional authorities."
    },
    {
      year: "2022",
      title: "Commercial & Rental Expansion",
      desc: "To meet growing demands, we expanded our operations into renting retail stores, warehouse logistics, and selling premium houses in prime Tamale suburbs."
    },
    {
      year: "2026",
      title: "Leading Trusted Agency",
      desc: "Now serving over 500 happy clients with a reputation as the most authentic real estate broker providing 100% genuine documentation in Northern Ghana."
    }
  ];

  return (
    <div className="pt-24 bg-brand-gray min-h-screen">
      
      {/* Page Header */}
      <section className="bg-brand-teal text-white py-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-tealLight/15 blur-2xl rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand-orange text-xs md:text-sm font-semibold uppercase tracking-[0.25em] block mb-3"
          >
            Who We Are
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white text-3xl md:text-5xl font-extrabold mb-4"
          >
            About Zanjina Properties & Agency
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 font-light max-w-xl mx-auto text-sm md:text-base"
          >
            Tamale's premier property broker committed to authentic title checking and dispute-free acquisitions.
          </motion.p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto bg-white border-b border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Story Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <span className="text-brand-orange text-xs md:text-sm font-bold uppercase tracking-widest block mb-2">
                Our Origins
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark leading-snug">
                Securing Land Ownership in Northern Ghana
              </h2>
            </div>
            <p className="text-brand-slate/85 font-light text-sm md:text-base leading-relaxed">
              Founded in Tamale, Ghana, **ZANJINA PROPERTIES & AGENCY** was born out of a crucial need: protecting buyers from land scams, boundary disputes, and duplicate sales. We recognized that purchasing a plot or building a home represents a lifetime of savings, and investors deserve transparent guidance.
            </p>
            <p className="text-brand-slate/85 font-light text-sm md:text-base leading-relaxed">
              Over the years, we have built key relationships with traditional chiefs, local authorities, and the Lands Commission. Today, we stand as the region's preferred partner, recognized for our tagline: **"Providing Authentic & Genuine Documentation"**.
            </p>
          </motion.div>

          {/* Story Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[320px] sm:h-[400px] rounded-2xl overflow-hidden shadow-lg border-4 border-brand-gray"
          >
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
              alt="Luxury properties showcase"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-brand-teal/90 backdrop-blur text-white p-4 rounded-xl shadow border border-white/10 max-w-xs">
              <span className="text-brand-orange font-bold text-xs uppercase block mb-1">Our Location</span>
              <p className="text-xs font-light text-gray-200">Operating in Vittin, Fuo, Kamina, Airport Residential, and across Tamale Central.</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-4 md:px-8 bg-brand-gray border-b border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 md:p-12 rounded-2xl border border-gray-200/50 shadow-sm flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="w-14 h-14 bg-brand-teal/5 flex items-center justify-center rounded-xl flex-shrink-0 text-brand-teal">
              <FaBullseye size={26} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-brand-dark mb-4">Our Mission</h3>
              <p className="text-brand-slate/85 font-light text-sm leading-relaxed">
                To eliminate land acquisition insecurity in Tamale by offering verified, dispute-free plots and contemporary buildings with fully certified site plans, survey indentures, and transparent client relationships.
              </p>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-white p-8 md:p-12 rounded-2xl border border-gray-200/50 shadow-sm flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="w-14 h-14 bg-brand-orange/5 flex items-center justify-center rounded-xl flex-shrink-0 text-brand-orange">
              <FaEye size={26} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-brand-dark mb-4">Our Vision</h3>
              <p className="text-brand-slate/85 font-light text-sm leading-relaxed">
                To be the leading and most trusted real estate agency in Northern Ghana, driving sustainable property development and establishing gold-standard legal document tracking for local and diaspora investors.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-4 md:px-8 bg-white border-b border-gray-50">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-orange text-xs md:text-sm font-semibold uppercase tracking-widest block mb-2">Our Foundation</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark">Our Core Values</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, idx) => (
              <motion.div
                key={value.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-brand-gray p-6 rounded-xl border border-gray-200/40 text-center flex flex-col items-center space-y-4"
              >
                <div className="w-12 h-12 rounded-lg bg-brand-orange/5 flex items-center justify-center">
                  {value.icon}
                </div>
                <h3 className="text-base font-bold text-brand-dark">{value.title}</h3>
                <p className="text-brand-slate/75 text-xs font-light leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 px-4 md:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-brand-orange text-xs md:text-sm font-semibold uppercase tracking-widest block mb-2">Our History</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark">How We Developed</h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-brand-teal/20 ml-4 md:ml-32 py-4 space-y-12">
          {timelineEvents.map((evt, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Floating Year indicator */}
              <div className="absolute -left-4 md:-left-36 top-1.5 flex items-center md:justify-end w-8 md:w-32">
                <span className="text-brand-orange font-extrabold text-lg md:text-xl block bg-brand-gray px-1.5">
                  {evt.year}
                </span>
              </div>

              {/* Timeline circle point */}
              <span className="absolute -left-2 top-3 w-4 h-4 rounded-full bg-brand-teal border-4 border-brand-gray group-hover:bg-brand-orange transition-colors duration-300"></span>

              {/* Timeline Card */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100/80">
                <h3 className="font-bold text-base md:text-lg text-brand-dark mb-2">{evt.title}</h3>
                <p className="text-brand-slate/80 text-xs md:text-sm font-light leading-relaxed">{evt.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;
