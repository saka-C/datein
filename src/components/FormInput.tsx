import React from 'react';

interface FormInputProps {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  hint?: string;
  multiline?: boolean;
  rows?: number;
}

export default function FormInput({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  hint,
  multiline = false,
  rows = 3,
}: FormInputProps) {
  const sharedClasses =
    'w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm ' +
    'focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-rose-400/50 transition-all duration-200 ' +
    'hover:border-white/20';

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-widest text-white/60">
        {label}
        {required && <span className="text-rose-400 ml-1">*</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={rows}
          className={`${sharedClasses} resize-none leading-relaxed`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={sharedClasses}
        />
      )}
      {hint && (
        <p className="text-[11px] text-white/35 leading-snug">{hint}</p>
      )}
    </div>
  );
}
