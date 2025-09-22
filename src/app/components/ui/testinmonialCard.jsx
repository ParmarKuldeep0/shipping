'use client'
import { useState, useEffect } from 'react';

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const testimonials = [
    {
  id: 1,
  content: "Their shipping solutions streamlined our supply chain. Deliveries are always on time and hassle-free!",
  rating: 5
},
{
  id: 2,
  content: "Exceptional service! Our international shipments reached clients faster and at reduced costs.",
  rating: 5
},
{
  id: 3,
  content: "A reliable logistics partner we can count on. Professional, efficient, and customer-focused.",
  rating: 4
}

  ];

  // Auto slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      setProgress(0); // Reset progress
    }, 5000);

    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 1, 100));
    }, 50);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [currentIndex, testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setProgress(0);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setProgress(0);
  };

  const goToTestimonial = (index) => {
    if (index === currentIndex) return;
    setCurrentIndex(index);
    setProgress(0);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-xl transition-all duration-300 ${
          index < rating ? 'text-yellow-400' : 'text-gray-300'
        }`}
      >
        ★
      </span>
    ));
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className=" pb-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4" style={{ fontFamily: "Bruno Ace SC" }}>
            Customer Testimonials
          </h2>
          <p className="text-gray-600 text-lg">
            Hear what our customers have to say about us
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 relative overflow-hidden">
          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 
                     p-3 rounded-full bg-white shadow-md hover:bg-gray-50 
                     transition-all duration-300 z-10"
            aria-label="Previous testimonial"
          >
            ←
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 
                     p-3 rounded-full bg-white shadow-md hover:bg-gray-50 
                     transition-all duration-300 z-10"
            aria-label="Next testimonial"
          >
            →
          </button>

          {/* Content */}
          <div className="text-center">
            {/* Rating */}
            <div className="flex justify-center mb-6">
              {renderStars(currentTestimonial.rating)}
            </div>

            {/* Testimonial Text */}
            <blockquote className="mb-8">
              <p className="text-xl text-gray-700 italic leading-relaxed">
                "{currentTestimonial.content}"
              </p>
            </blockquote>

            {/* Customer Info */}
            <div>
              
              <h3 className="text-lg font-semibold text-gray-800">
                {currentTestimonial.name}
              </h3>
              <p className="text-gray-600">
                {currentTestimonial.role}
              </p>
            </div>
          </div>

          {/* Progress bar for auto-slide */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-200">
            <div 
              className="h-full bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-8 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-gradient-to-r from-blue-400 to-purple-500 scale-125' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;