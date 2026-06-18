import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaStar, FaQuoteLeft } from 'react-icons/fa';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Alhaji Mohammed Rahaman",
      role: "Plot Owner in Fuo",
      rating: 5,
      review: "Zanjina Properties helped me secure my first two residential plots in Fuo. They handled all the indentation and surveying documents seamlessly. There was zero litigation, and the registration process at the Lands Commission was completely stress-free. Truly genuine real estate brokers!",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      id: 2,
      name: "Madam Fusheina Zakaria",
      role: "Tenant in Vittin",
      rating: 5,
      review: "Renting a modern executive apartment in Vittin can be difficult, but Zanjina Properties & Agency made it extremely simple. They connected me to the perfect landlord, ensured constant water and power utilities were tested, and secured a very clear tenancy agreement.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      id: 3,
      name: "Dr. Eric Osei",
      role: "Homeowner in Airport Residential",
      rating: 5,
      review: "I bought a luxury 4-bedroom villa through Zanjina. Given my busy schedule, I was highly impressed by their quick communication and the authenticity of the paperwork. Everything was done by the book, keeping my investment completely secure.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      id: 4,
      name: "Mr. Ibrahim Musah",
      role: "Commercial Tenant in Tamale Central",
      rating: 5,
      review: "We rented a spacious commercial storefront near Tamale market for our wholesale business. The lease terms are transparent, and Zanjina helped coordinate key inspections. They are hands down the most trustworthy agency in the Northern Region.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 }
      }
    },
    exit: (dir) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 }
      }
    })
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <section className="py-24 px-4 md:px-8 bg-white border-b border-gray-50 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-orange text-xs md:text-sm font-semibold uppercase tracking-[0.25em] block mb-3">
            Client Success
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-4">
            What Our Clients Say
          </h2>
          <p className="text-brand-slate/75 font-light text-sm md:text-base">
            Read real feedback from clients who have purchased plots, rented commercial stores, or bought modern houses in Tamale with our guidance.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative glass-card rounded-2xl p-8 md:p-14 shadow-md max-w-3xl mx-auto border border-gray-100 flex flex-col items-center">
          
          {/* Quote Icon decorative */}
          <div className="absolute top-6 left-6 text-brand-teal/10 pointer-events-none">
            <FaQuoteLeft size={80} />
          </div>

          <div className="w-full relative min-h-[260px] sm:min-h-[220px] flex flex-col items-center text-center z-10">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex flex-col items-center"
              >
                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-6 text-brand-orange">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <FaStar key={i} size={16} />
                  ))}
                </div>

                {/* Review Paragraph */}
                <blockquote className="text-brand-dark/95 text-base md:text-lg italic font-light leading-relaxed mb-8 max-w-2xl">
                  "{testimonials[currentIndex].review}"
                </blockquote>

                {/* Author Info */}
                <div className="flex items-center gap-4 mt-auto">
                  <img
                    src={testimonials[currentIndex].avatar}
                    alt={testimonials[currentIndex].name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand-teal/20"
                  />
                  <div className="text-left">
                    <cite className="not-italic font-bold text-sm text-brand-dark block">
                      {testimonials[currentIndex].name}
                    </cite>
                    <span className="text-xs text-brand-slate/70 font-medium block">
                      {testimonials[currentIndex].role}
                    </span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4 mt-8 md:mt-12 z-20">
            <button
              onClick={handlePrev}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-brand-dark hover:bg-brand-teal hover:text-white hover:border-brand-teal transition-all duration-300"
              aria-label="Previous review"
            >
              <FaChevronLeft size={12} />
            </button>
            <span className="text-xs font-semibold text-brand-slate/60">
              {currentIndex + 1} / {testimonials.length}
            </span>
            <button
              onClick={handleNext}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-brand-dark hover:bg-brand-teal hover:text-white hover:border-brand-teal transition-all duration-300"
              aria-label="Next review"
            >
              <FaChevronRight size={12} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
