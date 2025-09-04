import React from "react";

const Gallery = () => {
  const images = [
    { src: "/IMG-20250903-WA0033.jpg", alt: "Project 1" },
    { src: "/IMG-20250903-WA0036.jpg", alt: "Project 2" },
    { src: "/IMG-20250903-WA0041.jpg", alt: "Project 3" },
    { src: "/IMG-20250903-WA0046.jpg", alt: "Project 4" },
    { src: "/IMG-20250903-WA0060.jpg", alt: "Project 5" },
    { src: "/IMG-20250903-WA0070.jpg", alt: "Project 6" },
    { src: "/IMG-20250903-WA0084.jpg", alt: "Project 7" },
    { src: "/IMG-20250903-WA0086.jpg", alt: "Project 8" },
    { src: "/IMG-20250903-WA0088.jpg", alt: "Project 9" },
    { src: "/IMG-20250903-WA0050.jpg", alt: "Project 9" },
    { src: "/IMG-20250903-WA0053.jpg", alt: "Project 9" },
    { src: "/IMG-20250903-WA0055.jpg", alt: "Project 9" },
    { src: "/IMG-20250903-WA0057.jpg", alt: "Project 9" },
    { src: "/IMG-20250903-WA0058.jpg", alt: "Project 9" },
    { src: "/IMG-20250903-WA0060.jpg", alt: "Project 9" },
    { src: "/IMG-20250903-WA0061.jpg", alt: "Project 9" },
    { src: "/IMG-20250903-WA0066.jpg", alt: "Project 9" },
    { src: "/IMG-20250903-WA0067.jpg", alt: "Project 9" },
    { src: "/IMG-20250903-WA0074.jpg", alt: "Project 9" },
    { src: "/IMG-20250903-WA0077.jpg", alt: "Project 9" },
    { src: "/gallery/IMG-20250903-WA0034.jpg", alt: "Project 10" },
    { src: "/gallery/IMG-20250903-WA0041.jpg", alt: "Project 11" },
    { src: "/gallery/IMG-20250903-WA0048.jpg", alt: "Project 12" },
    { src: "/gallery/IMG-20250903-WA0049.jpg", alt: "Project 13" },
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Gallery
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A showcase of our recent plumbing and waterproofing projects. 
            Each project highlights our dedication to quality and detail.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-2xl shadow-lg border border-gray-200"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
