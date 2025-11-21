import { motion } from 'framer-motion';

export default function Countdown() {
  // Placeholder: Replace with actual countdown logic
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex justify-center items-center py-4 text-2xl font-bold text-gold"
    >
      Next Match Starts In: <span className="ml-2">00d 00h 00m 00s</span>
    </motion.div>
  );
}
