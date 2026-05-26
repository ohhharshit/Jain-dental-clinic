"use client";
import { motion } from "framer-motion";

interface AnimateInViewProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in seconds before animation starts */
  delay?: number;
  /** Direction to animate from: "up" | "down" | "left" | "right" */
  direction?: "up" | "down" | "left" | "right";
  /** Distance in pixels to travel */
  distance?: number;
  /** Duration in seconds */
  duration?: number;
  /** Trigger once or every time */
  once?: boolean;
}

const directionMap = {
  up:    { y:  1, x:  0 },
  down:  { y: -1, x:  0 },
  left:  { x:  1, y:  0 },
  right: { x: -1, y:  0 },
};

export default function AnimateInView({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 40,
  duration = 0.6,
  once = true,
}: AnimateInViewProps) {
  const { x: dx, y: dy } = directionMap[direction];

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: dx * distance, y: dy * distance }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}
