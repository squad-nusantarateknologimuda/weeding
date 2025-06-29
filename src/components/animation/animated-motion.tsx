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
  enableBlur?: boolean;
}

export default function AnimatedMotion({
  children,
  className,
  duration = 0.5,
  delay = 0,
  direction = "up",
  distance = 30,
  enableBlur = false,
}: AnimatedMotionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const getInitialPosition = () => {
    switch (direction) {
      case "up":
        return {
          y: distance,
          opacity: 0,
          filter: enableBlur ? "blur(5px)" : "none",
        };
      case "down":
        return {
          y: -distance,
          opacity: 0,
          filter: enableBlur ? "blur(5px)" : "none",
        };
      case "left":
        return {
          x: distance,
          opacity: 0,
          filter: enableBlur ? "blur(5px)" : "none",
        };
      case "right":
        return {
          x: -distance,
          opacity: 0,
          filter: enableBlur ? "blur(5px)" : "none",
        };
      default:
        return {
          y: distance,
          opacity: 0,
          filter: enableBlur ? "blur(5px)" : "none",
        };
    }
  };

  const getFinalPosition = () => {
    switch (direction) {
      case "up":
      case "down":
        return { y: 0, opacity: 1, filter: "none" };
      case "left":
      case "right":
        return { x: 0, opacity: 1, filter: "none" };
      default:
        return { y: 0, opacity: 1, filter: "none" };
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
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
