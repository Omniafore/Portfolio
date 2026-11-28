import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { FeaturedProjectsSlider } from '../components/FeaturedProjectsSlider';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { ContactSection } from '../components/ContactSection';

export const HomePage: React.FC = () => {
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState('Website Development');
  const location = useLocation();

  // Scroll to hash on mount if present
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView();
      }
    }
  }, [location.hash]);

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView();
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView();
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedServiceForInquiry(serviceTitle === 'Custom Software & Platforms' ? 'Custom Software & Digital Platforms' : serviceTitle);
    scrollToContact();
  };

  return (
    <main>
      {/* 01 Hero Section */}
      <Hero
        onExploreServices={scrollToServices}
        onGetInTouch={scrollToContact}
      />

      {/* 02 Agency Vision & Telemetry (No video) */}
      <AboutSection />

      {/* 03 Core Capabilities & Services (With responsive slider) */}
      <ServicesSection onSelectService={handleSelectService} />

      {/* 04 Featured Works & Concept Specimens Slider */}
      <FeaturedProjectsSlider />

      {/* 05 Why Choose Us (With Fast Delivery & Interactive Carousel Slider) */}
      <WhyChooseUs />

      {/* 06 Direct Intake & Contact */}
      <ContactSection service={selectedServiceForInquiry} onServiceChange={setSelectedServiceForInquiry} />
    </main>
  );
};

export default HomePage;
