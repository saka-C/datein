import type { ItineraryItem } from '../types/date';
import { Clock } from 'lucide-react';

interface ItineraryTimelineProps {
  items: ItineraryItem[];
}

export default function ItineraryTimeline({ items }: ItineraryTimelineProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="relative">
      {/* Vertical Line */}
      <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-rose-400/50 via-pink-300/30 to-transparent" />

      <div className="space-y-6">
        {items.map((item, index) => (
          <div
            key={index}
            className="relative flex items-start gap-5 group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Dot */}
            <div className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 shadow-lg shadow-rose-500/30 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <Clock className="w-4 h-4 text-white" />
            </div>

            {/* Content */}
            <div className="flex-1 pb-2 pt-1 group-hover:translate-x-1 transition-transform duration-300">
              <span className="block text-xs font-semibold text-rose-300 tracking-widest uppercase mb-1">
                {item.time}
              </span>
              <span className="block text-white/90 text-sm sm:text-base font-medium leading-snug">
                {item.activity}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
