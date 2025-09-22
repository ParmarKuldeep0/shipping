import React from "react";
import { ImagesSlider } from "../ui/images-slider";
import RotatingText from "../ui/rotating-text";
import CircularText from "../ui/circularText";

const images = [
  "img/slider/slider-1.jpg",
  "img/slider/slider-2.jpg",
  "img/slider/slider-3.jpg",
];

const HeroSection = () => {
  return (
    <div className="h-[100vh] w-full relative">
      <ImagesSlider images={images} overlay={true} direction="up">
        {/* Centered Content */}
        <div className="relative z-50 flex flex-col items-center justify-center h-full text-center px-4">
          <h1
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-white drop-shadow-lg flex flex-wrap justify-center items-center gap-2"
            style={{ fontFamily: "Bruno Ace SC" }}
          >
            We Deliver{" "}
            <RotatingText
              texts={[
                "On-Time",
                "Worldwide",
                "With Safety",
                "With Trust",
                "Efficiency",
                "Reliability",
                "Beyond Borders",
              ]}
              mainClassName="inline-block text-cyan-400"
              staggerFrom="last"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-120%", opacity: 0 }}
              staggerDuration={0.05}
              splitLevelClassName="overflow-hidden pb-1"
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              rotationInterval={3000}
            />
          </h1>

          <p className="mt-6 max-w-2xl text-lg sm:text-xl text-gray-200 drop-shadow-md">
            Delivering reliable and efficient shipping solutions across the
            globe with speed, safety, and expertise.
          </p>

          <a
            href="/services"
            className="mt-6 inline-block bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition"
          >
            Explore Services
          </a>
        </div>

        {/* Circular Text Badge */}
        <div className="absolute bottom-10 left-10 z-50">
          <CircularText
            text="SHIPPING*SOLUTIONS*WORLDWIDE*"
            onHover="speedUp"
            spinDuration={20}
            className="w-32 h-32 text-white"
          />
        </div>
      </ImagesSlider>
    </div>
  );
};

export default HeroSection;
