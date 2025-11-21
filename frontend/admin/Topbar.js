export default function Topbar({ setSidebarOpen }) {
  return (
    <header className="bg-black text-gold flex items-center justify-between px-6 py-4 shadow-lg">
      <button className="md:hidden" onClick={() => setSidebarOpen((open) => !open)}>
        <span className="material-icons">menu</span>
      </button>
      <div className="font-bold text-xl">GNPL Admin Panel</div>
      <div className="flex items-center gap-4">
        {/* Add user avatar, logout, dark mode toggle here */}
      </div>
    </header>
  );
}
