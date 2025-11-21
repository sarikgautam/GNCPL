import { motion } from 'framer-motion';

export default function PhotoHighlights() {
  // Placeholder: Replace with actual photo highlights
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto my-8 p-6 bg-black bg-opacity-60 rounded-xl border-2 border-gold shadow-lg"
    >
      <h3 className="text-2xl font-bold text-gold mb-4">Photo Highlights</h3>
      <div className="flex gap-4 flex-wrap justify-center">
        <img src="/highlight1.jpg" alt="Highlight 1" className="h-32 w-32 object-cover rounded-lg border-2 border-gold" />
        <img src="/highlight2.jpg" alt="Highlight 2" className="h-32 w-32 object-cover rounded-lg border-2 border-gold" />
        {/* Add more highlights here */}
      </div>
    </motion.section>
  );
}
