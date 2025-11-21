import QRCode from 'qrcode.react';

export default function MatchQRCode({ matchId }) {
  const url = typeof window !== 'undefined' ? `${window.location.origin}/match/${matchId}` : '';
  return (
    <div className="flex flex-col items-center gap-2">
      <QRCode value={url} size={128} fgColor="#B22234" bgColor="#FFD700" />
      <span className="text-gold font-bold">Scan for Match Info</span>
    </div>
  );
}
