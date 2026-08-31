import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Calendar, X } from 'lucide-react';

interface RsvpModalProps {
  isOpen: boolean;
  onClose: () => void;
  waNumber: string;
}

export default function RsvpModal({ isOpen, onClose, waNumber }: RsvpModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleAccept = () => {
    // Fire confetti
    const end = Date.now() + 1500;
    const colors = ['#f43f5e', '#fb7185', '#fda4af', '#fce7f3', '#ffffff'];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    const waText = encodeURIComponent('Aku siap buat date nanti! 💖');
    const waUrl = `https://wa.me/${waNumber}?text=${waText}`;
    setTimeout(() => window.open(waUrl, '_blank'), 800);
    onClose();
  };

  const handleReschedule = () => {
    const waText = encodeURIComponent('Hei, boleh kita reschedule dulu untuk date-nya? 🙏');
    const waUrl = `https://wa.me/${waNumber}?text=${waText}`;
    window.open(waUrl, '_blank');
    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
    >
      <div className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-slide-up"
        style={{ background: 'linear-gradient(135deg, #1a0a0e 0%, #2d0d1a 50%, #1a0a0e 100%)' }}
      >
        {/* Top decorative bar */}
        <div className="h-1 w-full bg-gradient-to-r from-rose-500 via-pink-400 to-rose-500" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-8 pt-7 text-center">
          {/* Icon */}
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center shadow-lg shadow-rose-500/40">
            <Heart className="w-8 h-8 text-white fill-white" />
          </div>

          <h3 className="text-xl font-bold text-white mb-2">Are you coming? 🥺</h3>
          <p className="text-white/60 text-sm mb-8 leading-relaxed">
            Let me know if you'll be there so I can make it extra special for you 💌
          </p>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleAccept}
              className="w-full py-4 rounded-2xl font-bold text-white text-base transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-rose-500/40"
              style={{ background: 'linear-gradient(135deg, #f43f5e, #e11d48)' }}
            >
              I'm In! 💖
            </button>
            <button
              onClick={handleReschedule}
              className="w-full py-4 rounded-2xl font-semibold text-white/70 text-base border border-white/10 hover:border-white/20 hover:text-white hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Reschedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
