import { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import ProjectCard from "../project-card/project-card.component.jsx";

import { projectsData } from "../../projectsData";

export default function Projects() {
  const carouselRef = useRef();
  const [width, setWidth] = useState(0);
  // Motion value for x-axis translation
  const x = useMotionValue(0);

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
    const handleResize = () => {
      if (carouselRef.current) {
        setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const slideLeft = () => {
    const currentX = x.get();
    const newX = Math.min(currentX + 500, 0); // Move right (increase x), max 0
    animate(x, newX, { duration: 0.5, ease: "easeOut" });
  };

  const slideRight = () => {
    const currentX = x.get();
    const newX = Math.max(currentX - 500, -width); // Move left (decrease x), min -width
    animate(x, newX, { duration: 0.5, ease: "easeOut" });
  };

  return (
    <section className="mb-32 overflow-hidden relative">
      <div className="max-w-[1690px] mx-auto px-4 md:px-8 mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-nura text-primary mb-3">Featured Projects</h2>
        <p className="text-gray-500 uppercase tracking-[0.2em] font-medium text-sm">Crafting Digital Experiences</p>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            aria-label="Scroll projects left"
            onClick={slideLeft}
            className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button
            aria-label="Scroll projects right"
            onClick={slideRight}
            className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      <div className="pl-4 md:pl-8 cursor-grab active:cursor-grabbing">
        <motion.div
          ref={carouselRef}
          className="flex gap-8"
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          style={{ x }}
          whileTap={{ cursor: "grabbing" }}
        >
          {projectsData.map((project, index) => (
            <ProjectCard
              key={index}
              picture={project.picture}
              title={project.title}
              category={project.category}
              kind={project.kind}
              description={project.description}
              visitUrl={project.visitUrl}
            />
          ))}
        </motion.div>
      </div>

      {/* Decorative Progress Bar Line */}
      <div className="w-full h-[1px] bg-gray-100 mt-12 mx-auto max-w-[1690px]"></div>
    </section>
  );
}
