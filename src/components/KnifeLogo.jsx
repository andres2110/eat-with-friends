import { motion } from "framer-motion";
import { useState } from "react";
const knifeAnimation = {
  animate: {
    x: [10, 0, 10],
    y: [10, 0, 10],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      repeatType: "loop",
      ease: "easeInOut",
    },
  },
};

export default function KnifeLogo({ animate }) {
  // const [animate, setAnimate] = useState(animate);
  return (
    <>
      {animate ? (
        <motion.div {...knifeAnimation}>
          <svg xmlns="http://www.w3.org/2000/svg" width="291" height="291" fill="none">
            <path
              fill="#DAD7CD"
              d="M52.659 17.072 271.285 235.71a18.2 18.2 0 0 1 5.33 12.86 18.185 18.185 0 0 1-18.185 18.194 18.183 18.183 0 0 1-12.862-5.325l-55.727-55.726-42.886 42.849-94.308-94.308A96.999 96.999 0 0 1 50.56 19.242l2.098-2.17Zm2.922 37.224-.618 1.334a72.75 72.75 0 0 0 12.707 79.236l2.134 2.243 77.163 77.164 34.29-34.302L55.581 54.296Z"
            />
          </svg>
        </motion.div>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="291" height="291" fill="none">
          <path
            fill="#DAD7CD"
            d="M52.659 17.072 271.285 235.71a18.2 18.2 0 0 1 5.33 12.86 18.185 18.185 0 0 1-18.185 18.194 18.183 18.183 0 0 1-12.862-5.325l-55.727-55.726-42.886 42.849-94.308-94.308A96.999 96.999 0 0 1 50.56 19.242l2.098-2.17Zm2.922 37.224-.618 1.334a72.75 72.75 0 0 0 12.707 79.236l2.134 2.243 77.163 77.164 34.29-34.302L55.581 54.296Z"
          />
        </svg>
      )}
    </>
  );
}
