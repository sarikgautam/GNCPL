import { motion } from 'framer-motion';

export default function PointsTable() {
  // Placeholder: Replace with API integration
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto my-8 p-6 bg-black bg-opacity-60 rounded-xl border-2 border-gold shadow-lg"
    >
      <h3 className="text-2xl font-bold text-gold mb-4">Points Table (Top 4)</h3>
      <table className="w-full text-white">
        <thead>
          <tr className="border-b border-gold">
            <th className="py-2">Team</th>
            <th>MP</th>
            <th>W</th>
            <th>L</th>
            <th>NRR</th>
            <th>Pts</th>
          </tr>
        </thead>
        <tbody>
          {/* Placeholder rows */}
          <tr>
            <td className="py-2">Team 1</td>
            <td>4</td>
            <td>3</td>
            <td>1</td>
            <td>+1.25</td>
            <td>6</td>
          </tr>
          <tr>
            <td className="py-2">Team 2</td>
            <td>4</td>
            <td>2</td>
            <td>2</td>
            <td>+0.75</td>
            <td>4</td>
          </tr>
        </tbody>
      </table>
    </motion.section>
  );
}
