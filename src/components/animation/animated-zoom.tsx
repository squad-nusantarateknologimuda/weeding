"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedZoomProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  type?:
    | "zoomIn"
    | "zoomInUp"
    | "zoomInDown"
    | "zoomInLeft"
    | "zoomInRight"
    | "zoomInRotate";
  scale?: number;
  bounce?: number;
}

export default function AnimatedZoom({
  children,
  delay = 0,
  duration = 1, // Increased duration for smoother animation
  className,
  type = "zoomIn",
  scale = 0.5, // Increased initial scale for smoother zoom
  bounce = 0.3, // Reduced bounce for smoother motion
}: AnimatedZoomProps) {
  const animations = {
    zoomIn: {
      initial: { opacity: 0, scale },
      animate: { opacity: 1, scale: 1 },
    },
    zoomInUp: {
      initial: { opacity: 0, scale, y: 100 }, // Reduced distance
      animate: { opacity: 1, scale: 1, y: 0 },
    },
    zoomInDown: {
      initial: { opacity: 0, scale, y: -100 }, // Reduced distance
      animate: { opacity: 1, scale: 1, y: 0 },
    },
    zoomInLeft: {
      initial: { opacity: 0, scale, x: -100 }, // Reduced distance
      animate: { opacity: 1, scale: 1, x: 0 },
    },
    zoomInRight: {
      initial: { opacity: 0, scale, x: 100 }, // Reduced distance
      animate: { opacity: 1, scale: 1, x: 0 },
    },
    zoomInRotate: {
      initial: { opacity: 0, scale, rotate: -120 }, // Reduced rotation
      animate: { opacity: 1, scale: 1, rotate: 0 },
    },
  };

  return (
    <motion.div
      initial={animations[type].initial}
      animate={animations[type].animate}
      transition={{
        duration: duration,
        delay: delay,
        type: "spring",
        stiffness: 150, // Reduced stiffness for smoother spring
        damping: 25, // Increased damping for less oscillation
        bounce: bounce,
      }}
      whileHover={{
        scale: 1.03, // Reduced hover scale
        transition: { duration: 0.3 }, // Increased hover duration
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
