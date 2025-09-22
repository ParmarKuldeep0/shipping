import React, { Suspense, lazy } from 'react';
import HeroSection from './heroSection';
import AboutSection from './AboutSection';
import ServiceSection from './ServiceSection';
import WhyChooseUs from './whyChooseUs';
import CTASection from './cta';

// Lazy-load heavy components
const ImageGallery = lazy(() => import('./imageGallery'));
const TestimonialCarousel = lazy(() => import('../ui/testinmonialCard'));
const Accordion = lazy(() => import('../ui/accoridan'));

const Home = () => {
  return (
    <>

      <HeroSection />
      <AboutSection />
      <ServiceSection />
      <WhyChooseUs />

      <Suspense fallback={<div className="text-center py-20">Loading gallery...</div>}>
        <ImageGallery />
      </Suspense>

      <Suspense fallback={<div className="text-center py-20">Loading testimonials...</div>}>
        <TestimonialCarousel />
      </Suspense>

      <Suspense fallback={<div className="text-center py-20">Loading FAQ...</div>}>
        <Accordion />
      </Suspense>

      <CTASection />
    </>
  );
};

export default Home;
