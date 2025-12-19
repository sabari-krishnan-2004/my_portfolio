
import { motion } from "framer-motion";
import { useState } from "react";
import { personalInfo } from "@/data/portfolioData";
import { Typewriter } from "@/components/ui/typewriter";
import { MagneticText } from "@/components/ui/morphing-cursor";

// Geometric decorative elements
const GeometricElements = () => {
  // Generate a distinct set of shapes with fixed random seeds or just hardcoded variety
  // to ensure they are spread out.
  // We use a fixed seed-like approach by map index to keep re-renders consistent if possible, 
  // though Math.random is fine for this effect.
  const shapes = Array.from({ length: 60 }).map((_, i) => ({
    id: i,
    type: i % 15, // Increased types + randoms
    top: Math.random() * 100,
    left: Math.random() * 100,
    // Size: 60% chance of being small (5-25px), 40% chance of being larger (20-80px)
    size: Math.random() < 0.6 ? Math.random() * 20 + 5 : Math.random() * 60 + 20,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.5 + 0.3,
    colorType: Math.floor(Math.random() * 5),
    // For random polygons (type 14), generate a random path string
    randomPath: `polygon(${Array.from({ length: Math.floor(Math.random() * 5) + 3 }).map(() => `${Math.floor(Math.random() * 100)}% ${Math.floor(Math.random() * 100)}%`).join(',')})`
  }));

  const getShapeStyle = (type: number, colorType: number) => {
    // varied color bases
    const colors = [
      "bg-primary/20 border-primary/20",
      "bg-secondary/40 border-secondary/40",
      "bg-accent/30 border-accent/30",
      "bg-muted-foreground/20 border-muted-foreground/20",
      "bg-foreground/10 border-foreground/10"
    ];
    const colorClass = colors[colorType];
    const base = `absolute backdrop-blur-sm ${colorClass}`;

    const borderColor = colorClass.split(' ')[1] || "border-primary/20";

    switch (type) {
      case 0: return `${base} rounded-full`; // Circle
      case 1: return `${base} rounded-none rotate-12`; // Square
      case 2: return `absolute border-2 ${borderColor} rounded-xl`; // Border Square
      case 3: return `absolute border-2 border-dashed ${borderColor} rounded-full`; // Dashed Ring
      case 4: return `${base}`; // Triangle
      case 5: return `${base}`; // Hexagon
      case 6: return `${base} rotate-45`; // Diamond
      case 7: return `${base}`; // Cross (thick)
      case 8: return `${base}`; // Star
      case 9: return `${base}`; // Pentagon
      case 10: return `${base}`; // Octagon
      case 11: return `${base}`; // Parallelogram
      case 12: return `${base}`; // Plus (Thin Cross)
      case 13: return `${base} rounded-full`; // Oval (via size manipulation or clip)
      case 14: return `${base}`; // Random Polygon
      default: return base;
    }
  };

  const getClipPath = (type: number, randomPath?: string) => {
    switch (type) {
      case 4: return 'polygon(50% 0%, 0% 100%, 100% 100%)'; // Triangle
      case 5: return 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'; // Hexagon
      case 7: return 'polygon(20% 0%, 80% 0%, 80% 20%, 100% 20%, 100% 80%, 80% 80%, 80% 100%, 20% 100%, 20% 80%, 0% 80%, 0% 20%, 20% 20%)'; // Cross (Thick)
      case 8: return 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'; // Star
      case 9: return 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)'; // Pentagon
      case 10: return 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'; // Octagon
      case 11: return 'polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)'; // Parallelogram
      case 12: return 'polygon(35% 0%, 65% 0%, 65% 35%, 100% 35%, 100% 65%, 65% 65%, 65% 100%, 35% 100%, 35% 65%, 0% 65%, 0% 35%, 35% 35%)'; // Plus (Thin)
      case 13: return 'ellipse(50% 30% at 50% 50%)'; // Oval-ish
      case 14: return randomPath || 'none'; // Random
      default: return 'none';
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Large faint gradient blobs for base atmosphere */}
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] rounded-full bg-primary/10 blur-3xl opacity-60"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 45, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-[-10%] right-[-5%] w-[35rem] h-[35rem] rounded-full bg-secondary/20 blur-3xl opacity-60"
        animate={{ scale: [1, 1.1, 1], x: [0, 30, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
      />

      {/* Scattered Shapes */}
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className={getShapeStyle(shape.type, shape.colorType)}
          style={{
            top: `${shape.top}%`,
            left: `${shape.left}%`,
            width: shape.size,
            height: shape.size,
            clipPath: getClipPath(shape.type, shape.randomPath),
          }}
          animate={{
            y: [0, -30, 0],
            rotate: shape.type % 2 === 0 ? [0, 360] : [0, -180],
            scale: [1, 1.1, 1],
            opacity: [shape.opacity, shape.opacity + 0.2, shape.opacity]
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Dedicated Center Shapes (Middle of Text and Image) */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={`center-${i}`}
          className={getShapeStyle(i % 15, i % 5)}
          style={{
            top: `${10 + (i * 8)}%`, // Spread vertically from 10% to 90%
            left: `${48 + (Math.random() * 6 - 3)}%`, // Tight center column (45-51%)
            width: Math.random() * 30 + 15,
            height: Math.random() * 30 + 15,
            clipPath: getClipPath(i % 15, `polygon(${Array.from({ length: 4 }).map(() => `${Math.floor(Math.random() * 100)}% ${Math.floor(Math.random() * 100)}%`).join(',')})`),
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, Math.random() * 10 - 5, 0],
            rotate: [0, 360],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Edge Shapes (Bordering Frame) */}
      {Array.from({ length: 15 }).map((_, i) => {
        // Distribute to 4 edges: 0=top, 1=right, 2=bottom, 3=left
        const edge = i % 4;
        let top, left;

        if (edge === 0) { // Top
          top = Math.random() * 5; // 0-5%
          left = Math.random() * 100;
        } else if (edge === 1) { // Right
          top = Math.random() * 100;
          left = 95 + Math.random() * 5; // 95-100%
        } else if (edge === 2) { // Bottom
          top = 95 + Math.random() * 5; // 95-100%
          left = Math.random() * 100;
        } else { // Left
          top = Math.random() * 100;
          left = Math.random() * 5; // 0-5%
        }

        return (
          <motion.div
            key={`edge-${i}`}
            className={getShapeStyle(i % 10, i % 5)}
            style={{
              top: `${top}%`,
              left: `${left}%`,
              width: Math.random() * 25 + 10, // Generally smaller
              height: Math.random() * 25 + 10,
              clipPath: getClipPath(i % 10),
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
              rotate: [0, edge % 2 === 0 ? 10 : -10, 0]
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut"
            }}
          />
        );
      })}

      {/* Floating Lines for extra detail */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`line-${i}`}
          className="absolute h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent"
          style={{
            top: `${Math.random() * 90}%`,
            left: `${Math.random() * 80}%`,
            width: `${Math.random() * 100 + 50}px`,
            transform: `rotate(${Math.random() * 180}deg)`
          }}
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 5 + Math.random() * 5, repeat: Infinity }}
        />
      ))}
    </div>
  );
};

export const Hero = () => {

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20 bg-transparent">
      {/* Geometric decorations */}
      <GeometricElements />

      <div className="container mx-auto px-6 relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="max-w-5xl mx-auto lg:mx-0 lg:pl-16 xl:pl-24 flex flex-col justify-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6 text-center lg:text-left"
            >
              <div className="flex flex-col gap-6 items-center lg:items-start text-center lg:text-left">
                {/* Line 1 */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 justify-center lg:justify-start">
                  <MagneticText text="Building" hoverText="Crafting" className="text-4xl md:text-5xl lg:text-6xl" />
                  <MagneticText text="digital" hoverText="virtual" className="text-4xl md:text-5xl lg:text-6xl" />
                </div>

                {/* Line 2 */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 justify-center lg:justify-start">
                  <MagneticText text="products" hoverText="solutions" className="text-4xl md:text-5xl lg:text-6xl" />
                  <MagneticText text="with" hoverText="using" className="text-4xl md:text-5xl lg:text-6xl" />
                </div>

                {/* Line 3 */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 justify-center lg:justify-start">
                  <Typewriter
                    text={[
                      "React.js",
                      "Next.js",
                      "Node.js",
                      "TypeScript",
                      "creativity",
                    ]}
                    speed={70}
                    className="text-primary italic font-semibold"
                    waitTime={2000}
                    deleteSpeed={40}
                    cursorChar="_"
                    initialDelay={500}
                  />
                </div>
              </div>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base md:text-lg text-muted-foreground mb-8"
            >
              a <span className="font-semibold text-foreground">{personalInfo.title}</span> based in{" "}
              <span className="font-semibold text-foreground">{personalInfo.location}</span>.
              <br />
              {personalInfo.tagline}
            </motion.p>

            {/* Simple Contact Button Replacement */}
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              Let's Connect
            </motion.a>
          </div>

          {/* Right - Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex justify-end items-center -mt-80"
          >
            <div className="relative">
              {/* Photo without card background, larger size */}
              <img
                src="/meimage.png"
                alt={personalInfo.name}
                className="w-[40rem] h-auto object-cover rounded-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
