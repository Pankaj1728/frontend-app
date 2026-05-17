'use client';

import { useState, useEffect } from 'react';
import { Button } from '@mantine/core';
import { IconBrandWhatsapp, IconStarFilled } from '@tabler/icons-react';
import { motion, AnimatePresence } from 'framer-motion';

const APPROVAL_BADGES = [
  { name: 'Vijayalakshmi', amount: '₹70 Lakh', country: 'USA', flag: 'https://flagcdn.com/w40/us.png' },
  { name: 'Rahul Sharma', amount: '₹45 Lakh', country: 'UK', flag: 'https://flagcdn.com/w40/gb.png' },
  { name: 'Ananya Iyer', amount: '₹60 Lakh', country: 'Canada', flag: 'https://flagcdn.com/w40/ca.png' },
  { name: 'Sameer Khan', amount: '₹35 Lakh', country: 'Germany', flag: 'https://flagcdn.com/w40/de.png' },
];

export function HeroSection() {
  const [badgeIndex, setBadgeIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBadgeIndex((prev) => (prev + 1) % APPROVAL_BADGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const badge = APPROVAL_BADGES[badgeIndex];

  return (
    <section className="relative w-full bg-white overflow-hidden pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-[600px]">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="w-full lg:w-[55%] flex flex-col z-10 pt-10"
          >
            {/* Tagline */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex items-center gap-2 mb-6 uppercase tracking-wider"
            >
              <IconStarFilled className="text-yellow-400" size={20} />
              <span className="text-[#8424e8] font-bold text-sm">
                Your Ambition, Our Expertise, Global Success
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-5xl lg:text-[68px] font-extrabold text-[#8424e8] leading-[1.1] mb-8"
            >
              Get Guided by India&apos;s
              <br />
              <span className="text-[#520cbd]">Trusted Study</span>
              <br />
              Abroad Experts
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-gray-600 text-lg md:text-xl font-medium mb-12 max-w-xl leading-relaxed"
            >
              From choosing the right university to securing your education loan,
              we support you at every step of your journey.
            </motion.p>

            {/* Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex flex-wrap gap-5 mb-14"
            >
              <Button
                radius="xl"
                size="lg"
                bg="#8424e8"
                className="font-bold px-10 h-14 hover:scale-105 transition-transform shadow-xl shadow-purple-200"
              >
                Book Free Consultation
              </Button>
              <Button
                radius="xl"
                size="lg"
                variant="outline"
                color="#8424e8"
                leftSection={<IconBrandWhatsapp size={24} />}
                className="font-bold px-10 h-14 border-2 hover:bg-purple-50 transition-all"
              >
                WhatsApp
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 1 }}
              className="flex items-center gap-10 text-center text-[#8424e8]"
            >
              <div className="flex flex-col text-left">
                <span className="font-extrabold text-3xl">50,000+</span>
                <span className="text-gray-500 text-[13px] font-bold uppercase tracking-tight mt-1">Students Application</span>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div className="flex flex-col text-left">
                <span className="font-extrabold text-3xl">₹15,000 cr+</span>
                <span className="text-gray-600 text-sm font-medium mt-1">Sanctioned</span>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div className="flex flex-col text-left">
                <span className="font-extrabold text-3xl">15+</span>
                <span className="text-gray-500 text-[13px] font-bold uppercase tracking-tight mt-1">Loan Partners</span>
              </div>
            </motion.div>

            {/* Approval Notification Box */}
            <div className="mt-20 relative self-start">
              <AnimatePresence mode="wait">
                <motion.div
                  key={badge.name}
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.8 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="bg-white border-2 border-[#8424e8] rounded-full pl-6 pr-4 py-2 flex items-center justify-between min-w-[320px] relative z-10 shadow-2xl"
                >
                  <div className="flex flex-col items-start pr-8">
                    <span className="text-[#8424e8] font-extrabold text-[15px]">{badge.name}</span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-black font-black text-[18px]">{badge.amount}</span>
                      <span className="text-[#8424e8] text-[12px] font-bold uppercase tracking-tighter">Loan Approved</span>
                    </div>
                  </div>
                  <div className="w-12 h-[30px] rounded overflow-hidden flex-shrink-0 flex items-center justify-center border border-gray-100 shadow-inner">
                    <img 
                      src={badge.flag} 
                      alt={`${badge.country} Flag`} 
                      className="h-full w-full object-cover" 
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
              
              {/* Confetti Decoration - simple CSS representation */}
              <div className="absolute -top-16 -left-10 w-44 h-36 opacity-30 pointer-events-none z-0" 
                   style={{
                     backgroundImage: 'radial-gradient(circle, #facc15 3px, transparent 3px), radial-gradient(circle, #8424e8 3px, transparent 3px), radial-gradient(circle, #3b82f6 3px, transparent 3px), radial-gradient(circle, #22c55e 3px, transparent 3px)',
                     backgroundSize: '24px 24px, 28px 28px, 34px 34px, 42px 30px',
                     backgroundPosition: '0 0, 12px 12px, 22px 7px, 7px 22px'
                   }}>
              </div>
            </div>

          </motion.div>

          {/* Right Image/Graphic Area */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="w-full lg:w-[45%] relative mt-20 lg:mt-0 flex justify-center items-center min-h-[600px]"
          >
            {/* Using the user's provided hero banner image which already contains flags and background circles */}
            <div className="relative z-10 w-full flex justify-center items-center">
              <img 
                src="/assets/images/hero-banner.png" 
                alt="Student Study Abroad Consultancy" 
                className="w-full max-w-[550px] h-auto object-contain animate-float drop-shadow-2xl" 
                draggable="false"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
