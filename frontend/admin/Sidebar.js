import Link from 'next/link';

export default function Sidebar({ open, setOpen }) {
  return (
    <aside className={`bg-gradient-to-b from-red-900 to-black text-gold w-64 p-6 fixed h-full z-30 transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-64'}`}>
      <div className="font-extrabold text-2xl mb-8">GNPL Admin</div>
      <nav className="flex flex-col gap-4">
        <Link href="/admin/dashboard">Dashboard</Link>
        <Link href="/admin/teams">Teams</Link>
        <Link href="/admin/players">Players</Link>
        <Link href="/admin/fixtures">Fixtures</Link>
        <Link href="/admin/matches">Matches</Link>
        <Link href="/admin/live-scoring">Live Scoring</Link>
        <Link href="/admin/news">News</Link>
        <Link href="/admin/gallery">Gallery</Link>
        <Link href="/admin/settings">Settings</Link>
      </nav>
    </aside>
  );
}
