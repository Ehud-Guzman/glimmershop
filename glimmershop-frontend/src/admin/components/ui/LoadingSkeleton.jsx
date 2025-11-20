// admin/components/ui/LoadingSkeleton.jsx
import React from "react";
import { motion } from "framer-motion";

const LoadingSkeleton = ({ className = "", count = 1 }) => {
  const items = Array.from({ length: count }, (_, i) => i);
  
  return (
    <>
      {items.map((item) => (
        <motion.div
          key={item}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: item * 0.1 }}
          className={`bg-neutral-200 dark:bg-neutral-700 animate-pulse rounded-lg ${className}`}
        />
      ))}
    </>
  );
};

export default LoadingSkeleton;