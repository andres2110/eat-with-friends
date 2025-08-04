import { motion } from "framer-motion";
const forkAnimation = {
  animate: {
    x: [-10, 0, -10],
    y: [-10, 0, -10],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      repeatType: "loop",
      ease: "easeInOut",
    },
  },
};

export default function ForkLogo({ animate }) {
  return (
    <>
      {animate ? (
        <motion.div {...forkAnimation}>
          <svg xmlns="http://www.w3.org/2000/svg" width="334" height="340" fill="none">
            <path
              fill="#DAD7CD"
              d="m198.992 195.075-19.975-20.117L259.2 94.917 239.083 74.8l-80.041 80.183-20.117-19.975 80.183-80.183-20.116-20.117-90.1 90.242a42.5 42.5 0 0 0 0 60.067l10.058 10.058-90.242 90.1 20.117 20.117 90.1-90.242 10.058 10.058a42.501 42.501 0 0 0 60.067 0l90.242-90.1-20.117-20.116-80.183 80.183Z"
            ></path>
          </svg>
        </motion.div>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="334" height="340" fill="none">
          <path
            fill="#DAD7CD"
            d="m198.992 195.075-19.975-20.117L259.2 94.917 239.083 74.8l-80.041 80.183-20.117-19.975 80.183-80.183-20.116-20.117-90.1 90.242a42.5 42.5 0 0 0 0 60.067l10.058 10.058-90.242 90.1 20.117 20.117 90.1-90.242 10.058 10.058a42.501 42.501 0 0 0 60.067 0l90.242-90.1-20.117-20.116-80.183 80.183Z"
          ></path>
        </svg>
      )}
    </>
  );
}
