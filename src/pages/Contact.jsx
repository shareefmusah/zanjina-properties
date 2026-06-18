import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaRegClock, FaPaperPlane, FaCheckCircle, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Simple client-side input validation
  const validateForm = () => {
    const tempErrors = {};
    if (!formData.fullName.trim()) tempErrors.fullName = 'Full Name is required';
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone.trim())) {
      tempErrors.phone = 'Please enter a valid phone number';
    }
    
    if (formData.email.trim()) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        tempErrors.email = 'Please enter a valid email address';
      }
    }
    
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear field-specific error as they type
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate API submit delay
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({
          fullName: '',
          phone: '',
          email: '',
          message: ''
        });
      }, 1500);
    }
  };

  return (
    <div className="pt-24 bg-brand-gray min-h-screen">
      
      {/* Page Header */}
      <section className="bg-brand-teal text-white py-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-tealLight/15 blur-2xl rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-brand-orange text-xs md:text-sm font-semibold uppercase tracking-[0.25em] block mb-3">
            Get In Touch
          </span>
          <h1 className="text-white text-3xl md:text-5xl font-extrabold mb-4">
            Contact Zanjina Properties
          </h1>
          <p className="text-gray-300 font-light max-w-xl mx-auto text-sm md:text-base">
            Reach out directly for title searches, plot viewings, or property listings. Our Tamale team is ready to assist you.
          </p>
        </div>
      </section>

      {/* Split Screen Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side: Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col space-y-8"
          >
            <div>
              <span className="text-brand-orange text-xs md:text-sm font-bold uppercase tracking-wider block mb-2">
                Information Desk
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark leading-snug">
                Let's Build or Find Your Future
              </h2>
              <p className="text-brand-slate/85 font-light text-sm md:text-base leading-relaxed mt-4">
                Visit our office or call us directly. Our documentation vetting system handles indentures and survey verifications securely.
              </p>
            </div>

            {/* Contacts list */}
            <div className="flex flex-col space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-brand-teal/5 flex items-center justify-center text-brand-teal rounded-lg flex-shrink-0 mt-1">
                  <FaPhoneAlt size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-brand-dark">Call Our Agent</h4>
                  <a href="tel:+233246859298" className="text-brand-slate/85 font-light text-sm hover:text-brand-orange transition-colors duration-300">
                    +233 24 685 9298
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-brand-teal/5 flex items-center justify-center text-brand-teal rounded-lg flex-shrink-0 mt-1">
                  <FaEnvelope size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-brand-dark">Email Support</h4>
                  <a href="mailto:zanjinapropertiesagency@gmail.com" className="text-brand-slate/85 font-light text-sm hover:text-brand-orange transition-colors duration-300 break-all">
                    zanjinapropertiesagency@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-brand-teal/5 flex items-center justify-center text-brand-teal rounded-lg flex-shrink-0 mt-1">
                  <FaMapMarkerAlt size={17} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-brand-dark">Office Location</h4>
                  <p className="text-brand-slate/85 font-light text-sm">
                    Tamale, Northern Region, Ghana
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-brand-teal/5 flex items-center justify-center text-brand-teal rounded-lg flex-shrink-0 mt-1">
                  <FaRegClock size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-brand-dark">Business Hours</h4>
                  <ul className="text-brand-slate/80 font-light text-xs space-y-1 mt-1 leading-relaxed">
                    <li><strong className="font-semibold text-brand-dark">Monday - Friday:</strong> 8:00 AM - 5:00 PM</li>
                    <li><strong className="font-semibold text-brand-dark">Saturday:</strong> 9:00 AM - 2:00 PM</li>
                    <li><strong className="font-semibold text-brand-dark">Sunday:</strong> Closed</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Quick Action Badges */}
            <div className="bg-brand-teal/5 border border-brand-teal/10 rounded-xl p-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div>
                <h4 className="font-bold text-xs text-brand-dark uppercase tracking-wider mb-1">Instant Chat Vetted</h4>
                <p className="text-xs text-brand-slate/75 font-light">We respond instantly to WhatsApp inquiries.</p>
              </div>
              <a
                href="https://wa.me/233246859298"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs uppercase tracking-wider py-2.5 px-5 flex items-center gap-1.5 rounded-lg"
              >
                <FaWhatsapp size={14} />
                WhatsApp Us
              </a>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-8 md:p-10 rounded-2xl border border-gray-200/50 shadow-md">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <h3 className="text-xl font-bold text-brand-dark pb-4 border-b border-gray-100 flex items-center gap-2">
                      Send Us A Message
                    </h3>

                    {/* Name Input */}
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-brand-dark mb-2">
                        Full Name <span className="text-brand-orange">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Alhaji Rahaman"
                        className={`w-full px-4 py-3 bg-white text-brand-dark border ${
                          errors.fullName ? 'border-brand-orange focus:border-brand-orange' : 'border-gray-200/70 focus:border-brand-teal'
                        } rounded-xl font-medium placeholder-gray-400 focus:outline-none transition-colors text-sm shadow-inner`}
                      />
                      {errors.fullName && (
                        <span className="text-brand-orange text-xs font-semibold mt-1.5 block">{errors.fullName}</span>
                      )}
                    </div>

                    {/* Contact details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Phone Input */}
                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-brand-dark mb-2">
                          Phone Number <span className="text-brand-orange">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+233 24 685 9298"
                          className={`w-full px-4 py-3 bg-white text-brand-dark border ${
                            errors.phone ? 'border-brand-orange focus:border-brand-orange' : 'border-gray-200/70 focus:border-brand-teal'
                          } rounded-xl font-medium placeholder-gray-400 focus:outline-none transition-colors text-sm shadow-inner`}
                        />
                        {errors.phone && (
                          <span className="text-brand-orange text-xs font-semibold mt-1.5 block">{errors.phone}</span>
                        )}
                      </div>

                      {/* Email Input */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-brand-dark mb-2">
                          Email Address <span className="text-gray-400">(Optional)</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="client@gmail.com"
                          className={`w-full px-4 py-3 bg-white text-brand-dark border ${
                            errors.email ? 'border-brand-orange focus:border-brand-orange' : 'border-gray-200/70 focus:border-brand-teal'
                          } rounded-xl font-medium placeholder-gray-400 focus:outline-none transition-colors text-sm shadow-inner`}
                        />
                        {errors.email && (
                          <span className="text-brand-orange text-xs font-semibold mt-1.5 block">{errors.email}</span>
                        )}
                      </div>

                    </div>

                    {/* Message Textarea */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-brand-dark mb-2">
                        Your Message / Property Inquiries <span className="text-brand-orange">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={5}
                        placeholder="I would like to schedule a viewing for plots at Fuo, Tamale..."
                        className={`w-full px-4 py-3 bg-white text-brand-dark border ${
                          errors.message ? 'border-brand-orange focus:border-brand-orange' : 'border-gray-200/70 focus:border-brand-teal'
                        } rounded-xl font-medium placeholder-gray-400 focus:outline-none transition-colors text-sm shadow-inner resize-none`}
                      />
                      {errors.message && (
                        <span className="text-brand-orange text-xs font-semibold mt-1.5 block">{errors.message}</span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary py-4 font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2 rounded-xl"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <FaPaperPlane size={12} />
                          Send Inquiry
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  /* Success message block */
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', damping: 20 }}
                    className="py-12 text-center flex flex-col items-center justify-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                      <FaCheckCircle size={40} />
                    </div>
                    <h3 className="text-2xl font-extrabold text-brand-dark">Message Sent Successfully!</h3>
                    <p className="text-brand-slate/85 font-light text-sm max-w-sm leading-relaxed pb-4">
                      Thank you for contacting Zanjina Properties & Agency. Our local area representative will review your message and reach out to you via your phone number shortly.
                    </p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="btn-outline text-xs uppercase tracking-wider py-2.5 px-6 rounded-lg"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
};

export default Contact;
