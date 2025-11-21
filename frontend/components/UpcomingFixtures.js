import { motion } from 'framer-motion';

export default function UpcomingFixtures() {
  // Placeholder: Replace with API integration
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto my-8 p-6 bg-black bg-opacity-60 rounded-xl border-2 border-gold shadow-lg"
    >
      <h3 className="text-2xl font-bold text-gold mb-4">Upcoming Fixtures</h3>
      <div className="text-white">No upcoming fixtures available.</div>
    </motion.section>
  );
}
