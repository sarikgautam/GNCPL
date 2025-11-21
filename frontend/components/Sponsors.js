import { motion } from 'framer-motion';

export default function Sponsors() {
  // Placeholder: Replace with actual sponsor logos
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto my-8 p-6 bg-black bg-opacity-60 rounded-xl border-2 border-gold shadow-lg"
    >
      <h3 className="text-2xl font-bold text-gold mb-4">Sponsors & Partners</h3>
      <div className="flex gap-8 justify-center items-center">
        <img src="/sponsor1.png" alt="Sponsor 1" className="h-16" />
        <img src="/sponsor2.png" alt="Sponsor 2" className="h-16" />
        {/* Add more sponsor logos here */}
      </div>
    </motion.section>
  );
}
