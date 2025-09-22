"use client";
import { useState } from "react";
import '../../styles/AboutPage.css'

export const Component = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center">
      <p className="m-0 text-transparent text-5xl sm:text-7xl md:text-8xl font-serif font-bold uppercase animate-text bg-[url('/img/text/upper.jpg')] bg-contain bg-clip-text opacity-80" style={{fontFamily: "Bruno Ace SC"}}>
        About Us
      </p>
      <p className="m-0 text-transparent text-5xl sm:text-2xl md:text-4xl font-serif font-bold uppercase animate-text-reverse bg-[url('/img/text/bottom.png')] bg-contain bg-clip-text opacity-80" style={{fontFamily: "Bruno Ace SC"}}>
       Connecting businesses worldwide with reliable logistics.
      </p>
    </div>
  );
};
