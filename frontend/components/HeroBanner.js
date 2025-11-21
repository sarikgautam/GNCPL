import { motion } from 'framer-motion';

export default function HeroBanner() {
  return (
    <motion.section
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center py-12 bg-gradient-to-r from-yellow-700 via-red-900 to-black text-center"
    >
      <h1 className="text-5xl md:text-7xl font-extrabold text-gold drop-shadow-lg mb-4">
        Gold Coast Nepalese Premier League
      </h1>
      <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
        GNPL 2025 – Cricket. Community. Celebration.
      </h2>
      <div className="flex gap-4 justify-center">
        <img src="/logo.png" alt="GNPL Logo" className="h-24 w-24 rounded-full border-4 border-gold shadow-lg" />
        {/* Add more cricket icons or banners here */}
      </div>
    </motion.section>
  );
}
