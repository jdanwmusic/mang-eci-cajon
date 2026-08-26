'use client';
import { useState } from 'react';

interface Props {
  name: string;
  images: string[];
}

export default function CajonGallery({ name, images }: Props) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0a06]">
        <div className="aspect-square">
          <img
            src={`/images/cajons/${images[active]}`}
            alt={`${name} cajon - foto ${active + 1}`}
            className="h-full w-full object-contain p-6"
          />
        </div>
      </div>
      {images.length > 1 && (
        <div className="mt-4 flex gap-3">
          {images.map((img, i) => (
            <button
              key={`${img}-${i}`}
              onClick={() => setActive(i)}
              className={`h-20 w-20 overflow-hidden rounded-lg border-2 ${active === i ? 'border-brand-400' : 'border-white/10'} bg-[#0f0a06] transition-colors`}
              aria-label={`Lihat foto ${i + 1}`}
              aria-pressed={active === i}
            >
              <img src={`/images/cajons/${img}`} alt="" className="h-full w-full object-contain p-1" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}