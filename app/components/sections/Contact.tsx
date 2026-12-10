'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const contactInfo = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#64ffda]"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    label: 'Phone',
    value: '(+62) 851 7316 8975',
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#64ffda]"
      >
        <rect width="20" height="16" x="2" y="4" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    label: 'Email',
    value: 'farhanaqsalwijaya8@gmail.com',
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#64ffda]"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Address',
    value: 'Lumajang, East Java, Indonesia',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function Contact() {
  // ✅ Semua state dikumpulkan di atas
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Hanya SATU fungsi handleSubmit dengan API call
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus('success');
        // Reset form
        setFormData({
          firstname: '',
          lastname: '',
          email: '',
          phone: '',
          service: '',
          message: '',
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="py-8 md:py-16"
    >
      {/* Grid 2 kolom: Form kiri, Contact info kanan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        
        {/* Left - Form */}
        <motion.div
          variants={itemVariants}
          className="bg-[#1e2d3d] rounded-lg p-6 md:p-10"
        >
          <h2 className="text-2xl md:text-3xl font-mono font-bold text-[#64ffda] mb-4">
            Let&apos;s work together
          </h2>
          <p className="text-[#8892b0] font-mono text-sm md:text-base mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Nesciunt sit illo esse commodi.
          </p>

          {/* ✅ Tampilkan notifikasi sukses/error */}
          {submitStatus === 'success' && (
            <div className="bg-green-500/10 border border-green-500 text-green-500 px-4 py-3 rounded mb-4 font-mono text-sm">
              ✓ Message sent successfully! I'll get back to you soon.
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded mb-4 font-mono text-sm">
              ✗ Failed to send message. Please try again.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="firstname"
                placeholder="Firstname"
                value={formData.firstname}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full bg-[#0a0a0f] border border-[#2a3f5f] rounded px-4 py-3 text-white font-mono text-sm placeholder-[#8892b0] focus:outline-none focus:border-[#64ffda] transition-colors disabled:opacity-50"
              />
              <input
                type="text"
                name="lastname"
                placeholder="Lastname"
                value={formData.lastname}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full bg-[#0a0a0f] border border-[#2a3f5f] rounded px-4 py-3 text-white font-mono text-sm placeholder-[#8892b0] focus:outline-none focus:border-[#64ffda] transition-colors disabled:opacity-50"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full bg-[#0a0a0f] border border-[#2a3f5f] rounded px-4 py-3 text-white font-mono text-sm placeholder-[#8892b0] focus:outline-none focus:border-[#64ffda] transition-colors disabled:opacity-50"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                value={formData.phone}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full bg-[#0a0a0f] border border-[#2a3f5f] rounded px-4 py-3 text-white font-mono text-sm placeholder-[#8892b0] focus:outline-none focus:border-[#64ffda] transition-colors disabled:opacity-50"
              />
            </div>

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full bg-[#0a0a0f] border border-[#2a3f5f] rounded px-4 py-3 text-[#8892b0] font-mono text-sm focus:outline-none focus:border-[#64ffda] transition-colors appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238892b0' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
              }}
            >
              <option value="" disabled>
                Select a service
              </option>
              <option value="web-development">Web Development</option>
              <option value="ui-ux-design">UI/UX Design</option>
              <option value="logo-design">Logo Design</option>
              <option value="seo">SEO</option>
            </select>

            <textarea
              name="message"
              placeholder="Type your message here."
              value={formData.message}
              onChange={handleChange}
              disabled={isLoading}
              rows={6}
              className="w-full bg-[#0a0a0f] border border-[#2a3f5f] rounded px-4 py-3 text-white font-mono text-sm placeholder-[#8892b0] focus:outline-none focus:border-[#64ffda] transition-colors resize-y disabled:opacity-50"
            ></textarea>

            <button
              type="submit"
              disabled={isLoading}
              className="bg-[#64ffda] text-[#0a0a0f] px-8 py-3 rounded-full font-mono text-sm font-semibold hover:bg-opacity-80 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Sending...' : 'Send message'}
            </button>
          </form>
        </motion.div>

        {/* Right - Contact Info */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col justify-center gap-6 lg:gap-8"
        >
          {contactInfo.map((item, index) => (
            <div key={index} className="flex items-start gap-4">
              {/* Icon Box - Background gelap, icon hijau */}
              <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-[#1e2d3d] rounded shrink-0">
                {item.icon}
              </div>

              {/* Label & Value */}
              <div className="flex-1">
                <p className="text-[#8892b0] font-mono text-xs md:text-sm mb-1">
                  {item.label}
                </p>
                <p className="text-white font-mono text-sm md:text-base">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}