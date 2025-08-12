import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  },
};

const TimelineEntry = ({ year, title, description, isLeft }) => {
  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const lightColor = '#e6edf3';
  const darkColor = '#24292f';

  const color = useTransform(
    scrollYProgress,
    [0.45, 0.55],
    isLeft ? [darkColor, lightColor] : [lightColor, darkColor]
  );

  const contentSide = isLeft ? 'lg:text-left' : 'lg:text-right';
  const contentOrder = isLeft ? 'lg:order-1' : 'lg:order-2';
  const yearOrder = isLeft ? 'lg:order-2' : 'lg:order-1';
  const subTextColor = isLeft ? 'text-secondary-dark' : 'lg:text-secondary-light';
  const yearAlign = isLeft ? 'lg:justify-start' : 'lg:justify-end';

  const ArrowComponent = () => (
    <div className={`arrow ${isLeft ? 'arrow-right' : 'arrow-left'} hidden lg:block w-24 h-0.5 bg-red-500`}></div>
  );

  return (
    <motion.div
      ref={targetRef}
      className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 items-center mb-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <motion.div variants={itemVariants} className={`py-4 ${contentOrder} ${contentSide}`}>
        <h2 className={`font-serif text-4xl lg:text-5xl font-bold mb-4 ${isLeft ? 'text-accent' : 'text-primary-light'}`}>
          {title}
        </h2>
        <p className={`leading-relaxed ${subTextColor}`}>{description}</p>
      </motion.div>

      <motion.div variants={itemVariants} className={`flex items-center space-x-4 ${yearOrder} ${yearAlign} py-4`}>
        {isLeft ? (
          <>
            <motion.h3 style={{ color }} className="text-5xl lg:text-7xl font-semibold">
              {year}
            </motion.h3>
            <ArrowComponent />
          </>
        ) : (
          <>
            <ArrowComponent />
            <motion.h3 style={{ color }} className="text-5xl lg:text-7xl font-semibold">
              {year}
            </motion.h3>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};

export default TimelineEntry;