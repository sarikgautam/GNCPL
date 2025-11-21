import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function LiveTicker() {
  const [ticker, setTicker] = useState('GNPL: Welcome to the Gold Coast Nepalese Premier League!');
  // Placeholder: Replace with live match API integration
  useEffect(() => {
    // Fetch live ticker data from API
  }, []);
  return (
    <motion.div
      initial={{ x: '-100%' }}
      animate={{ x: 0 }}
      transition={{ duration: 1 }}
      className="w-full bg-gold text-black py-2 px-4 font-bold text-lg overflow-x-auto whitespace-nowrap shadow-lg"
      style={{ position: 'fixed', top: 0, left: 0, zIndex: 50 }}
    >
      {ticker}
    </motion.div>
  );
}
