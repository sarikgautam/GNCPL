export default function SocialShare({ url, title }) {
  return (
    <div className="flex gap-2 items-center">
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white px-2 py-1 rounded">Facebook</a>
      <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer" className="bg-blue-400 text-white px-2 py-1 rounded">Twitter</a>
      <a href={`https://wa.me/?text=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-2 py-1 rounded">WhatsApp</a>
    </div>
  );
}
