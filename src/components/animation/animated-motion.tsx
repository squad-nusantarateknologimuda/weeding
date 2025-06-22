"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";

interface AnimatedMotionProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
}

export default function AnimatedMotion({
  children,
  className,
  duration = 0.5,
  delay = 0,
  direction = "up",
  distance = 30, // Reduced distance for smoother animation
}: AnimatedMotionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 }); // Reduced threshold for earlier triggering

  const getInitialPosition = () => {
    switch (direction) {
      case "up":
        return { y: distance, opacity: 0, filter: "blur(10px)" };
      case "down":
        return { y: -distance, opacity: 0, filter: "blur(10px)" };
      case "left":
        return { x: distance, opacity: 0, filter: "blur(10px)" };
      case "right":
        return { x: -distance, opacity: 0, filter: "blur(10px)" };
      default:
        return { y: distance, opacity: 0, filter: "blur(10px)" };
    }
  };

  const getFinalPosition = () => {
    switch (direction) {
      case "up":
      case "down":
        return { y: 0, opacity: 1, filter: "blur(0px)" };
      case "left":
      case "right":
        return { x: 0, opacity: 1, filter: "blur(0px)" };
      default:
        return { y: 0, opacity: 1, filter: "blur(0px)" };
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={getInitialPosition()}
      animate={isInView ? getFinalPosition() : getInitialPosition()}
      exit={getInitialPosition()}
      transition={{
        duration: duration,
        delay: delay,
        ease: "easeOut", // Changed to simpler easing
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
