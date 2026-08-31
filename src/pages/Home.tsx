import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Copy, Eye, Sparkles, Heart, CheckCheck, Link2, ExternalLink } from 'lucide-react';
import FormInput from '../components/FormInput';
import type { DateData, ItineraryItem } from '../types/date';
import { buildInviteUrl } from '../utils/encoder';

const defaultData: DateData = {
  title: '',
  date: '',
  time: '',
  locationName: '',
  mapUrl: '',
  dressCode: '',
  message: '',
  itinerary: [{ time: '', activity: '' }],
  waNumber: '',
};

export default function Home() {
  const navigate = useNavigate();
  const resultRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<DateData>(defaultData);
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const setField = <K extends keyof DateData>(key: K, value: DateData[K]) => {
    setData(prev => ({ ...prev, [key]: value }));
  };

  const setItineraryItem = (index: number, field: keyof ItineraryItem, value: string) => {
    setData(prev => {
      const updated = [...prev.itinerary];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, itinerary: updated };
    });
  };

  const addItineraryItem = () => {
    setData(prev => ({
      ...prev,
      itinerary: [...prev.itinerary, { time: '', activity: '' }],
    }));
  };

  const removeItineraryItem = (index: number) => {
    setData(prev => ({
      ...prev,
      itinerary: prev.itinerary.filter((_, i) => i !== index),
    }));
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildInviteUrl(data);
    setGeneratedUrl(url);
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePreview = () => {
    const url = buildInviteUrl(data);
    const parsed = new URL(url);
    navigate(`${parsed.pathname}${parsed.search}`);
  };

  return (
    <div className="min-h-screen bg-[#0d0408] text-white">
      {/* Background gradient blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-rose-900/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-pink-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-rose-800/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Date Invitation Generator
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-3 bg-gradient-to-br from-white via-rose-100 to-rose-300 bg-clip-text text-transparent leading-tight">
            Create a Magical<br />Date Invitation
          </h1>
          <p className="text-white/50 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
            Fill in the details below and generate a beautiful, shareable invitation link — no sign-up required.
          </p>
        </div>

        {/* Form Card */}
        <form onSubmit={handleGenerate} className="space-y-8">

          {/* Section: Basics */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-5">
            <div className="flex items-center gap-2 mb-1">
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
              <h2 className="text-sm font-bold uppercase tracking-widest text-white/70">The Occasion</h2>
            </div>
            <FormInput
              label="Invitation Title"
              id="title"
              value={data.title}
              onChange={e => setField('title', e.target.value)}
              placeholder="e.g. A Special Evening for You 🌹"
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <FormInput
                label="Date"
                id="date"
                type="date"
                value={data.date}
                onChange={e => setField('date', e.target.value)}
                required
              />
              <FormInput
                label="Time"
                id="time"
                type="time"
                value={data.time}
                onChange={e => setField('time', e.target.value)}
                required
              />
            </div>
            <FormInput
              label="Personal Message"
              id="message"
              value={data.message}
              onChange={e => setField('message', e.target.value)}
              placeholder="Write something sweet to set the mood..."
              multiline
              rows={3}
            />
          </section>

          {/* Section: Location & Details */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-5">
            <div className="flex items-center gap-2 mb-1">
              <Link2 className="w-4 h-4 text-rose-400" />
              <h2 className="text-sm font-bold uppercase tracking-widest text-white/70">Location & Details</h2>
            </div>
            <FormInput
              label="Location Name"
              id="locationName"
              value={data.locationName}
              onChange={e => setField('locationName', e.target.value)}
              placeholder="e.g. Rooftop Garden, Grand Hyatt"
              required
            />
            <FormInput
              label="Map URL"
              id="mapUrl"
              type="url"
              value={data.mapUrl}
              onChange={e => setField('mapUrl', e.target.value)}
              placeholder="https://maps.google.com/..."
              hint="Paste a Google Maps or any map link here"
            />
            <FormInput
              label="Dress Code"
              id="dressCode"
              value={data.dressCode}
              onChange={e => setField('dressCode', e.target.value)}
              placeholder="e.g. Smart Casual · Earth Tones 🌿"
            />
          </section>

          {/* Section: Itinerary */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-rose-400" />
                <h2 className="text-sm font-bold uppercase tracking-widest text-white/70">Itinerary</h2>
              </div>
              <button
                type="button"
                onClick={addItineraryItem}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-300 border border-rose-400/30 rounded-lg hover:bg-rose-500/10 transition-all duration-200"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Step
              </button>
            </div>

            {data.itinerary.map((item, index) => (
              <div key={index} className="flex gap-3 items-start group">
                <div className="flex-shrink-0 mt-1 w-6 h-6 rounded-full bg-rose-500/20 border border-rose-400/20 flex items-center justify-center text-rose-300 text-[10px] font-bold">
                  {index + 1}
                </div>
                <div className="flex-1 grid grid-cols-[100px_1fr] gap-3">
                  <input
                    type="text"
                    value={item.time}
                    onChange={e => setItineraryItem(index, 'time', e.target.value)}
                    placeholder="07:00 PM"
                    className="px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-rose-400/50 transition-all duration-200"
                  />
                  <input
                    type="text"
                    value={item.activity}
                    onChange={e => setItineraryItem(index, 'activity', e.target.value)}
                    placeholder="Describe the activity..."
                    className="px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-rose-400/50 transition-all duration-200"
                  />
                </div>
                {data.itinerary.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItineraryItem(index)}
                    className="flex-shrink-0 mt-1.5 p-1.5 text-white/20 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all duration-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </section>

          {/* Section: RSVP */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-base">💬</span>
              <h2 className="text-sm font-bold uppercase tracking-widest text-white/70">RSVP via WhatsApp</h2>
            </div>
            <FormInput
              label="WhatsApp Number"
              id="waNumber"
              type="tel"
              value={data.waNumber}
              onChange={e => setField('waNumber', e.target.value)}
              placeholder="e.g. 628123456789"
              hint="Include country code, no + sign (e.g. 628... for Indonesia)"
              required
            />
          </section>

          {/* Generate Button */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl font-bold text-base text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-rose-500/30"
            style={{ background: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 50%, #be123c 100%)' }}
          >
            ✨ Generate Invitation Link
          </button>
        </form>

        {/* Generated URL Output */}
        {generatedUrl && (
          <div ref={resultRef} className="mt-6 rounded-2xl border border-rose-400/20 bg-rose-500/5 p-5 space-y-4 animate-fade-in scroll-mt-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-widest text-rose-300">🎉 Link Undangan Siap Dibagikan</p>
            </div>
            
            <a
              href={generatedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-rose-400/30 rounded-xl p-3 transition-all duration-200 group text-left"
              title="Klik untuk membuka link undangan"
            >
              <p className="flex-1 text-xs text-rose-200/90 group-hover:text-rose-100 break-all font-mono leading-relaxed underline underline-offset-2 decoration-rose-400/40">
                {generatedUrl}
              </p>
              <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-rose-300 shrink-0 transition-colors" />
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer"
                style={copied
                  ? { background: 'rgba(34,197,94,0.15)', borderColor: 'rgba(34,197,94,0.3)', color: '#86efac' }
                  : { background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.85)' }
                }
              >
                {copied ? <CheckCheck className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Tersalin!' : 'Salin Link'}
              </button>

              <a
                href={generatedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 shadow-lg shadow-rose-500/20 text-center"
                style={{ background: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)' }}
              >
                <ExternalLink className="w-4 h-4" />
                Buka Undangan
              </a>

              <button
                type="button"
                onClick={handlePreview}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold text-white/90 border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 transition-all duration-200 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                Lihat Preview
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-white/25 text-xs">
          Made with <Heart className="inline w-3 h-3 text-rose-400 fill-rose-400 mx-1" /> · No data stored anywhere
        </div>
      </div>
    </div>
  );
}
