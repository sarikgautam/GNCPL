import { motion } from 'framer-motion';

export default function LiveMatchWidget() {
  // Placeholder: Replace with live match API integration
  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-black bg-opacity-70 rounded-xl p-6 my-6 mx-auto max-w-2xl shadow-lg border-2 border-gold"
    >
      <h3 className="text-2xl font-bold text-gold mb-2">Live Match</h3>
      <div className="text-white">No live match at the moment.</div>
    </motion.div>
  );
}
