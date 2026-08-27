'use client';
import { useState } from 'react';

interface Props {
  name: string;
  images: string[];
}

export default function CajonGallery({ name, images }: Props) {
  const [active, setActive] = useState(0);
  const mainImg = images[active];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 aspect-square">
        <img
          src={mainImg}
          alt={`${name} ${active + 1}`}
          className="h-full w-full object-contain p-6"
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`flex-shrink-0 h-20 w-20 rounded-xl border-2 overflow-hidden transition ${
                i === active ? 'border-brand-500' : 'border-neutral-200'
              }`}
              aria-label={`Foto ${i + 1}`}
            >
              <img src={img} alt={`${name} ${i + 1}`} className="h-full w-full object-contain p-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}