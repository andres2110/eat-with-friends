import { useState } from "react";
import { motion } from "framer-motion";
import ForkLogo from "../components/ForkLogo.jsx";
import KnifeLogo from "./KnifeLogo.jsx";

export default function PlatoRuleta({ restaurants, month }) {
  const [mixed, setMixed] = useState(false);
  const [list, setList] = useState(restaurants);
  const [result, setResult] = useState(null);
  const mixList = () => {
    const newList = [...restaurants].sort(() => Math.random() - 0.5);
    setList(newList);
  };
  const startShuffle = () => {
    setResult(null);
    setMixed(true);
    let counter = 0;
    const interval = setInterval(() => {
      mixList();
      counter++;
      if (counter > 13) {
        clearInterval(interval);
        const selected = restaurants[Math.floor(Math.random() * restaurants.length)];
        setList([selected]); // Mostrar solo el restaurante elegido
        setTimeout(() => {
          setResult(selected);
          setMixed(false);
        }, 1000);
      }
    }, 150);
  };
  const spring = { type: "spring", damping: 10, stiffness: 200 };
  const popUpAnimate = {
    initial: { opacity: 0, scale: 0 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        scale: { type: "spring", visualDuration: 0.8, bounce: 0.5 },
      },
    },
  };
  return (
    <div className="flex justify-center content-between items-center">
      <ForkLogo animate={mixed} />
      <div className="flex flex-col items-center justify-center">
        {result && (
          <motion.div {...popUpAnimate} className="absolute bg-[#588157] w-1/4 h-4/15 z-10 rounded-2xl flex flex-col items-center ">
            <p className="text-[#DAD7CD] font-semibold">Resturante para {month}</p>
            <p className="p-10 text-3xl text-[#DAD7CD] font-bold italic">{result.name}</p>
            <a href={result.localization} target="_blank" class="bg-amber-100 rounded-2xl hover:bg-amber-300 px-2 font-light mb-3">
              Maps
            </a>
          </motion.div>
        )}
        <div className="relative w-150 h-150 rounded-full bg-[#A3B18A] border-20 border-[#DAD7CD] flex items-center justify-center overflow-hidden">
          <ul className="grid grid-cols-4 gap-2">
            {list.map((r) => (
              <motion.li key={r.id} layout className="bg-white p-2 text-center rounded shadow text-xs font-semibold list-none" transition={spring}>
                {r.name}
              </motion.li>
            ))}
          </ul>
        </div>
        <button onClick={startShuffle} className="bg-[#588157] text-[#DAD7CD] px-6 py-2 font-semibold rounded-full mt-4 hover:bg-red-600" disabled={result !== null}>
          Obtener restaurante
        </button>
      </div>
      <KnifeLogo animate={mixed} />
    </div>
  );
}
