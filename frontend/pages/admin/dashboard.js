import AdminLayout from '../../admin/AdminLayout';

export default function Dashboard() {
  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold text-gold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {/* Add stats widgets here: Teams, Players, Matches, News, Gallery, etc. */}
        <div className="bg-black bg-opacity-80 rounded-xl p-6 text-center text-white border-2 border-gold">Teams: 0</div>
        <div className="bg-black bg-opacity-80 rounded-xl p-6 text-center text-white border-2 border-gold">Players: 0</div>
        <div className="bg-black bg-opacity-80 rounded-xl p-6 text-center text-white border-2 border-gold">Matches: 0</div>
        <div className="bg-black bg-opacity-80 rounded-xl p-6 text-center text-white border-2 border-gold">News: 0</div>
      </div>
    </AdminLayout>
  );
}
