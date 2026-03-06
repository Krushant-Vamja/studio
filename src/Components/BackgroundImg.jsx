import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const BackgroundImg = ({ Image }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-40%", "40%"]);

  return (
    <div ref={ref} className="relative h-[700px] w-full overflow-hidden">
      <motion.div
        className="absolute inset-0 z-0 h-[120%] w-full"
        style={{
          backgroundImage: `url(${Image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          y,
        }}
      ></motion.div>
    </div>
  );
};

export default BackgroundImg;
