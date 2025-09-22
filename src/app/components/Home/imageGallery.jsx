// GalleryPage.jsx
'use client'
import { useState } from 'react';

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
   const [fade, setFade] = useState(false); // For animation
  // Sample images data
  const galleryImages = [
  {
    thumbnail: 'img/service/ocean-freight.jpg',
    fullSize: 'img/service/ocean-freight.jpg',
    alt: 'Cargo ship at sea',
    title: 'Seamless Ocean Freight',
    caption: 'Reliable and efficient sea transport for all types of cargo worldwide.',
  },
  {
    thumbnail: 'img/service/air-freight.jpg',
    fullSize: 'img/service/air-freight.jpg',
    alt: 'Airplane flying above clouds',
    title: 'Swift Air Freight',
    caption: 'Fast and secure air shipping solutions to meet tight deadlines.',
  },
  {
    thumbnail: 'img/service/custom-clearance.jpg',
    fullSize: 'img/service/custom-clearance.jpg',
    alt: 'Customs paperwork',
    title: 'Hassle-Free Customs',
    caption: 'Smooth customs clearance ensuring your goods move without delays.',
  },
  {
    thumbnail: 'img/service/warehouse.jpg',
    fullSize: 'img/service/warehouse.jpg',
    alt: 'Organized warehouse',
    title: 'Advanced Warehousing',
    caption: 'State-of-the-art storage facilities keeping your inventory safe and organized.',
  },
  {
    thumbnail: 'img/service/project-cargo.jpg',
    fullSize: 'img/service/project-cargo.jpg',
    alt: 'Heavy cargo being transported',
    title: 'Project Cargo Experts',
    caption: 'Specialized handling for oversized and complex shipments with precision.',
  },
  {
    thumbnail: 'img/service/ocean-freight.jpg',
    fullSize: 'img/service/ocean-freight.jpg',
    alt: 'Cargo ship at night',
    title: 'Global Logistics',
    caption: 'Worldwide freight solutions connecting you to every corner of the globe.',
  },
  {
    thumbnail: 'img/service/air-freight.jpg',
    fullSize: 'img/service/air-freight.jpg',
    alt: 'Air cargo loading',
    title: 'Express Delivery',
    caption: 'Timely air shipments ensuring your business operations never stop.',
  },
  {
    thumbnail: 'img/service/custom-clearance.jpg',
    fullSize: 'img/service/custom-clearance.jpg',
    alt: 'Border clearance',
    title: 'Efficient Clearance',
    caption: 'Expert guidance and support for smooth cross-border shipping.',
  },
];


  const openLightbox = (image) => setSelectedImage(image);
  const closeLightbox = () => setSelectedImage(null);

  const navigateImage = (direction) => {
    if (!selectedImage) return;

    const currentIndex = galleryImages.findIndex(img => img.fullSize === selectedImage.fullSize);
    let newIndex;

    if (direction === 'prev') {
      newIndex = currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
    } else {
      newIndex = currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1;
    }

    // Trigger fade out, change image, fade in
    setFade(true);
    setTimeout(() => {
      setSelectedImage(galleryImages[newIndex]);
      setFade(false);
    }, 150); // 150ms fade
  };

  const handleKeyDown = (e) => {
    if (selectedImage) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateImage('prev');
      if (e.key === 'ArrowRight') navigateImage('next');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-12" onKeyDown={handleKeyDown} tabIndex={0}>
      <div className="flex justify-center text-center text-5xl mb-10">
        <h1 style={{ fontFamily: "Bruno Ace SC" }}>Image Gallery</h1>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
              onClick={() => openLightbox(image)}
            >
              <div className="aspect-w-4 aspect-h-3">
                <img 
                  src={image.thumbnail} 
                  alt={image.alt}
                  className="object-cover w-full h-64 transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4 text-white">
                  <h3 className="font-semibold text-lg">{image.title}</h3>
                  <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">{image.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedImage && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={closeLightbox}>
            <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <button 
                className="absolute -top-12 right-0 text-white text-3xl hover:text-gray-300 transition-colors"
                onClick={closeLightbox}
              >
                &times;
              </button>

              <div className="relative">
                <img 
                  src={selectedImage.fullSize} 
                  alt={selectedImage.alt}
                  className={`w-full h-auto max-h-[80vh] object-contain rounded-lg transition-opacity duration-150 ${fade ? 'opacity-0' : 'opacity-100'}`}
                />

                <button 
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  onClick={() => navigateImage('prev')}
                >
                  &#10094;
                </button>

                <button 
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  onClick={() => navigateImage('next')}
                >
                  &#10095;
                </button>
              </div>

              <div className="bg-white p-4 rounded-b-lg">
                <h3 className="font-bold text-xl text-gray-800">{selectedImage.title}</h3>
                <p className="text-gray-600">{selectedImage.caption}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryPage;