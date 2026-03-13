"use client";

import React, { useEffect, useState } from "react";
import assets from "../../../public/images";
import Image from "next/image";

const images = [
  assets.bg,
  assets.bgTwo,
  assets.bgThree
];

interface ImageSliderProps {
  children?: React.ReactNode;
}

const ImageSlider = ({ children }: ImageSliderProps) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-xl">

      {images.map((image, index) => (
        <Image
          key={index}
          src={image}
          alt={`Image ${index + 1}`}
          fill
          className={`absolute inset-0 object-cover transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          priority
        />
      ))}

      <div className="absolute inset-0 bg-black/30" />

      <div className="absolute top-0 left-0 w-full z-10 p-10 flex flex-col">
        {children}
      </div>

<div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">

  <p className="text-white text-3xl font-semibold">
    Your Trust is all we need
  </p>

  <div className="flex gap-3">
    {images.map((_, index) => (
      <span
        key={index}
        className={`w-8 h-1 rounded transition-all ${
          current === index ? "bg-[#40E0D0]" : "bg-white"
        }`}
      />
    ))}
  </div>

</div>

    </div>
  );
};

export default ImageSlider;