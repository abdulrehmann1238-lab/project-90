import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  lightText?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  lightText = false
}) => {
  return (
    <div className={`space-y-3 ${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}`}>
      {eyebrow && (
        <div className="inline-flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-brand-blue" />
          <span className="text-[11px] font-bold tracking-widest uppercase text-brand-blue">
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
          lightText ? 'text-white' : 'text-brand-navy'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            lightText ? 'text-brand-slate-muted' : 'text-brand-slate'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
