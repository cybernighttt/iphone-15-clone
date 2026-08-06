import React from "react";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import VideoCarousel from "./VideoCarousel";
import { rightImg, watchImg } from "../assets";

// Highlights Section Component
// Displays the "Get the highlights" text, links, and the video carousel
const Highlights = () => {
  // Setup GSAP animations for the title and links
  useGSAP(() => {
    // Fade in and slide up the title
    gsap.to("#title", { opacity: 1, y: 0 });
    
    // Fade in and slide up the links with a staggered effect
    gsap.to(".link", { opacity: 1, y: 0, duration: 1, stagger: 0.25 });
  }, []);

  return (
    <section
      id="highlights"
      className="common-padding bg-zinc h-full w-screen overflow-hidden"
    >
      <div className="screen-max-width">
        <div className="mb-12 w-full items-end justify-between md:flex">
          {/* Section Title */}
          <h1 id="title" className="section-heading">
            Get the highlights.
          </h1>

          {/* Action Links */}
          <div className="flex flex-wrap items-end gap-5">
            <p className="link">
              Watch the film
              <img src={watchImg} alt="Watch" className="ml-2" />
            </p>
            <p className="link">
              Watch the event
              <img src={rightImg} alt="Right" className="ml-2" />
            </p>
          </div>
        </div>

        {/* Video Carousel Component */}
        <VideoCarousel />
      </div>
    </section>
  );
};

export default Highlights;
