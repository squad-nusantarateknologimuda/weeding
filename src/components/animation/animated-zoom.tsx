"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";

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
  delay = 0.5,
  duration = 1,
  className,
  type = "zoomIn",
  scale = 0.5,
  bounce = 0.3,
}: AnimatedZoomProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const animations = {
    zoomIn: {
      initial: { opacity: 0, scale },
      animate: { opacity: 1, scale: 1 },
    },
    zoomInUp: {
      initial: { opacity: 0, scale, y: 100 },
      animate: { opacity: 1, scale: 1, y: 0 },
    },
    zoomInDown: {
      initial: { opacity: 0, scale, y: -100 },
      animate: { opacity: 1, scale: 1, y: 0 },
    },
    zoomInLeft: {
      initial: { opacity: 0, scale, x: -100 },
      animate: { opacity: 1, scale: 1, x: 0 },
    },
    zoomInRight: {
      initial: { opacity: 0, scale, x: 100 },
      animate: { opacity: 1, scale: 1, x: 0 },
    },
    zoomInRotate: {
      initial: { opacity: 0, scale, rotate: -120 },
      animate: { opacity: 1, scale: 1, rotate: 0 },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial={animations[type].initial}
      animate={isInView ? animations[type].animate : animations[type].initial}
      transition={{
        duration: duration,
        delay: delay,
        type: "spring",
        stiffness: 150,
        damping: 25,
        bounce: bounce,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
