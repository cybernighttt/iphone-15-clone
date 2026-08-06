import React, { useEffect, useState } from "react";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { heroVideo, smallHeroVideo } from "../assets";

// Hero Section Component
// Displays the main introductory video and call-to-action button
const Hero = () => {
  // State to determine which video to play based on screen size
  const [videoSrc, setVideoSrc] = useState(
    window.innerWidth < 760 ? smallHeroVideo : heroVideo,
  );

  // Function to dynamically switch video source on resize
  const handleVideoSrcSet = () => {
    if (window.innerWidth < 760) setVideoSrc(smallHeroVideo);
    else setVideoSrc(heroVideo);
  };

  // Add event listener to track window resize for responsiveness
  useEffect(() => {
    window.addEventListener("resize", handleVideoSrcSet);

    // Cleanup listener on unmount
    return () => window.removeEventListener("resize", handleVideoSrcSet);
  }, []);

  // Setup GSAP animations for elements appearing on mount
  useGSAP(() => {
    // Fade in the hero text
    gsap.to("#hero", {
      opacity: 1,
      delay: 2,
    });

    // Fade in and slide up the call-to-action button
    gsap.to("#cta", {
      opacity: 1,
      y: -50,
      delay: 2,
    });
  }, []);

  return (
    <section className="nav-height relative w-full bg-black">
      <div className="flex-center h-5/6 w-full flex-col">
        {/* Main Title */}
        <p id="hero" className="hero-title">
          iPhone 15 Pro
        </p>

        {/* Hero Video */}
        <div className="w-9/12 md:w-10/12">
          <video
            autoPlay
            muted
            playsInline
            key={videoSrc}
            className="pointer-events-none"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Call to Action Buttons */}
      <div
        id="cta"
        className="flex translate-y-20 flex-col items-center opacity-0"
      >
        <a href="#highlights" className="btn">
          Buy
        </a>
        <p className="text-xl font-normal">From $199/month or $999</p>
      </div>
    </section>
  );
};

export default Hero;
