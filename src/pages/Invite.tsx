import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { MapPin, Shirt, Heart, AlertCircle, ArrowLeft, Calendar, Clock } from 'lucide-react';
import { decodeData } from '../utils/encoder';
import type { DateData } from '../types/date';
import Countdown from '../components/Countdown';
import ItineraryTimeline from '../components/ItineraryTimeline';
import RsvpModal from '../components/RsvpModal';

function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  try {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

function formatTime(timeStr: string): string {
  if (!timeStr) return '';
  try {
    const [h, m] = timeStr.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 || 12;
    return `${hour}:${String(m).padStart(2, '0')} ${ampm}`;
  } catch {
    return timeStr;
  }
}

// Floating petals animation
function FloatingPetals() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="absolute text-rose-300/20 select-none animate-float"
          style={{
            left: `${10 + i * 12}%`,
            top: `${-5 + (i % 3) * 5}%`,
            fontSize: `${12 + (i % 3) * 6}px`,
            animationDuration: `${8 + i * 2}s`,
            animationDelay: `${i * 1.2}s`,
          }}
        >
          {i % 2 === 0 ? '🌸' : '✿'}
        </div>
      ))}
    </div>
  );
}

export default function Invite() {
  const [searchParams] = useSearchParams();
  const [data, setData] = useState<DateData | null>(null);
  const [error, setError] = useState(false);
  const [showRsvp, setShowRsvp] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const encoded = searchParams.get('d');
    if (!encoded) {
      setError(true);
      return;
    }
    const decoded = decodeData(encoded);
    if (!decoded) {
      setError(true);
      return;
    }
    setData(decoded);
    // Staggered reveal
    setTimeout(() => setRevealed(true), 100);
  }, [searchParams]);

  if (error) {
    return (
      <div className="min-h-screen bg-[#0d0408] flex flex-col items-center justify-center text-center px-6">
        <AlertCircle className="w-12 h-12 text-rose-400/60 mb-4" />
        <h1 className="text-xl font-bold text-white mb-2">Invalid Invitation Link</h1>
        <p className="text-white/50 text-sm mb-6">The link you opened appears to be broken or expired.</p>
        <Link
          to="/"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/30 transition-all duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          Create Your Own
        </Link>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-[#0d0408] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-rose-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0408] text-white relative overflow-x-hidden">
      <FloatingPetals />

      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-[60vh] bg-gradient-to-b from-rose-950/60 to-transparent" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-rose-900/25 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-pink-900/20 rounded-full blur-3xl" />
      </div>

      <div
        className="relative z-10 max-w-lg mx-auto px-4 py-10 transition-all duration-700"
        style={{ opacity: revealed ? 1 : 0, transform: revealed ? 'translateY(0)' : 'translateY(20px)' }}
      >
        {/* Back link (subtle) */}
        <div className="mb-8 flex justify-center">
          <Link to="/" className="inline-flex items-center gap-1.5 text-[11px] text-white/25 hover:text-white/50 transition-colors duration-200 uppercase tracking-widest">
            <ArrowLeft className="w-3 h-3" />
            Create yours
          </Link>
        </div>

        {/* ── Hero Section ── */}
        <div className="text-center mb-10">
          {/* Floating heart */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 shadow-2xl shadow-rose-500/50 mb-6 animate-heartbeat">
            <Heart className="w-8 h-8 text-white fill-white" />
          </div>

          <p className="text-xs uppercase tracking-[0.3em] text-rose-300/70 mb-3 font-semibold">
            You're invited to
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-br from-white via-rose-100 to-rose-300 bg-clip-text text-transparent leading-tight mb-4 px-2">
            {data.title}
          </h1>

          {/* Date & Time pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/8 border border-white/10 text-sm text-white/80">
              <Calendar className="w-3.5 h-3.5 text-rose-400" />
              {formatDate(data.date)}
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/8 border border-white/10 text-sm text-white/80">
              <Clock className="w-3.5 h-3.5 text-rose-400" />
              {formatTime(data.time)}
            </div>
          </div>

          {/* Personal Message */}
          {data.message && (
            <div className="mb-8 px-6 py-5 rounded-2xl bg-white/[0.04] border border-white/8 text-white/70 text-sm leading-relaxed italic">
              "{data.message}"
            </div>
          )}

          {/* Countdown */}
          <div className="mb-2">
            <p className="text-xs uppercase tracking-widest text-white/30 mb-4 font-semibold">Counting down to</p>
            <Countdown targetDate={data.date} targetTime={data.time} />
          </div>
        </div>

        {/* ── Details Card ── */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm overflow-hidden mb-6">
          <div className="px-6 py-5 border-b border-white/8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-white/40">Details</h2>
          </div>

          <div className="divide-y divide-white/8">
            {/* Location */}
            <div className="px-6 py-4 flex items-start gap-4 group">
              <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-rose-500/15 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-rose-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] uppercase tracking-widest text-white/35 font-semibold mb-0.5">Location</p>
                <p className="text-white/90 text-sm font-medium">{data.locationName}</p>
                {data.mapUrl && (
                  <a
                    href={data.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-1.5 text-xs text-rose-400 hover:text-rose-300 transition-colors duration-200 font-medium"
                  >
                    Open in Maps →
                  </a>
                )}
              </div>
            </div>

            {/* Dress Code */}
            {data.dressCode && (
              <div className="px-6 py-4 flex items-start gap-4">
                <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-rose-500/15 flex items-center justify-center">
                  <Shirt className="w-4 h-4 text-rose-400" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-white/35 font-semibold mb-0.5">Dress Code</p>
                  <p className="text-white/90 text-sm font-medium">{data.dressCode}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Itinerary ── */}
        {data.itinerary && data.itinerary.length > 0 && data.itinerary.some(i => i.activity) && (
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm overflow-hidden mb-6">
            <div className="px-6 py-5 border-b border-white/8">
              <h2 className="text-xs font-bold uppercase tracking-widest text-white/40">Our Plan for the Day</h2>
            </div>
            <div className="px-6 py-5">
              <ItineraryTimeline items={data.itinerary.filter(i => i.activity)} />
            </div>
          </div>
        )}

        {/* ── RSVP Button ── */}
        <div className="text-center py-4">
          <p className="text-white/40 text-sm mb-5">Will you be there? 🥺</p>
          <button
            onClick={() => setShowRsvp(true)}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base text-white shadow-2xl shadow-rose-500/40 transition-all duration-300 hover:scale-[1.04] active:scale-[0.97]"
            style={{ background: 'linear-gradient(135deg, #f43f5e, #e11d48, #be123c)' }}
          >
            <Heart className="w-5 h-5 fill-white" />
            Respond to Invitation
          </button>
        </div>

        {/* Footer */}
        <div className="mt-10 text-center text-white/20 text-[11px]">
          Made with <Heart className="inline w-2.5 h-2.5 text-rose-400/50 fill-rose-400/50 mx-0.5" /> · No data stored
        </div>
      </div>

      {/* RSVP Modal */}
      <RsvpModal
        isOpen={showRsvp}
        onClose={() => setShowRsvp(false)}
        waNumber={data.waNumber}
      />
    </div>
  );
}
