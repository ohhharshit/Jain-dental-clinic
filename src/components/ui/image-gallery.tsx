'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { useInView } from 'framer-motion';
import { AspectRatio } from '@/components/ui/aspect-ratio';

// Real gallery images from the clinic
const GALLERY_IMAGES = [
  { src: '/images/gallery/ff65b1805bb8b4c720884130602d3d62.webp', ratio: 4/3, alt: 'Modern luxury dental clinic reception area' },
  { src: '/images/gallery/5d21a1f9ebee13c4932dae01b70daedc.webp', ratio: 3/4, alt: 'Clinic interior' },
  { src: '/images/gallery/798e0021ae49c6e3830c8ea662d93916.webp', ratio: 4/3, alt: 'Dental treatment room' },
  { src: '/images/gallery/39c9fa3f4a056adde0232bbafcb68b3e.webp', ratio: 3/4, alt: 'Doctor consulting with patient' },
  { src: '/images/gallery/34c867a60085e729da647054b931d6ea.webp', ratio: 4/3, alt: 'Clinic equipment setup' },
  { src: '/images/gallery/464b655ab8d6be792b4a28030769a464.webp', ratio: 1/1, alt: 'Patient dental care checkup' },
  { src: '/images/gallery/6d8a855e2b6b4ed5114086e2a61ea0be.webp', ratio: 4/3, alt: 'Advanced dental equipment' },
  { src: '/images/gallery/886bf73ea0bc6278e666fe21a1d4f76c.webp', ratio: 3/4, alt: 'Clean dental clinic room' },
  { src: '/images/gallery/864c77472fa5959fe88061b7415ba555.webp', ratio: 4/3, alt: 'Advanced luxury treatment room and dental chair' },
  { src: '/images/gallery/4e958c17637a90249c7a01a797501d02.webp', ratio: 3/4, alt: 'Dental checkup session' },
  { src: '/images/gallery/6c5bd6aacb7623b4e5bb7386543584af.webp', ratio: 4/3, alt: 'Clinic reception lobby area' },
  { src: '/images/gallery/6d5d0f7e03c4968635ed68d4a7220c0d.webp', ratio: 1/1, alt: 'Sterile treatment room' },
  { src: '/images/gallery/d96d4059f700d91539dbe0aa7443cb76.webp', ratio: 4/3, alt: 'Modern dental clinic photo' },
  { src: '/images/gallery/d77885a9f05b54e124a0e711a9ac9ca9.webp', ratio: 3/4, alt: 'Patient dental care' },
  { src: '/images/gallery/bae72cef7f1adf3f567ccae8d552298a.webp', ratio: 4/3, alt: 'Welcoming clinic area' },
  { src: '/images/gallery/c571ad6db35f97407440f2bfd9621e36.webp', ratio: 1/1, alt: 'Friendly dentist consulting with smiling patient' },
  { src: '/images/gallery/ed76d7b6d7b959593e2fcbd430bc372c.webp', ratio: 4/3, alt: 'Happy family visiting V Smile Dental Care' },
  { src: '/images/gallery/a8fb627136dc3758dba813583abfa8db.webp', ratio: 3/4, alt: 'Clinic space snapshot' },
  { src: '/images/gallery/875ad1c4d4beda9a04fee8d6c0e898dd.webp', ratio: 4/3, alt: 'Modern clinic view' },
  { src: '/images/gallery/ba0137684d33f6a23cfce5332730fb3f.webp', ratio: 1/1, alt: 'High quality dental instruments' },
  { src: '/images/gallery/b2ecc7c203d55b9745cdad3d5ea6fc71.webp', ratio: 4/3, alt: 'Clinic treatment space' },
  { src: '/images/gallery/0ed41a69e84bf160533b892f3614926c.webp', ratio: 3/4, alt: 'Happy patient visit' },
  { src: '/images/gallery/190b7a24179bbdd5240aac382032878f.webp', ratio: 4/3, alt: 'Dental checkup and care' },
];

// Split images into 3 balanced columns
const col1 = GALLERY_IMAGES.filter((_, i) => i % 3 === 0);
const col2 = GALLERY_IMAGES.filter((_, i) => i % 3 === 1);
const col3 = GALLERY_IMAGES.filter((_, i) => i % 3 === 2);

interface AnimatedImageProps {
  alt: string;
  src: string;
  ratio: number;
  placeholder?: string;
}

function AnimatedImage({ alt, src, ratio, placeholder }: AnimatedImageProps) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' });
  const [isLoading, setIsLoading] = React.useState(true);
  const [imgSrc, setImgSrc] = React.useState(src);

  const handleError = () => {
    if (placeholder) setImgSrc(placeholder);
  };

  return (
    <AspectRatio
      ref={ref}
      ratio={ratio}
      className="relative w-full overflow-hidden rounded-xl border border-gray-100 bg-gray-50 shadow-sm"
    >
      <img
        alt={alt}
        src={imgSrc}
        className={cn(
          'absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-in-out',
          isInView && !isLoading ? 'opacity-100 scale-100' : 'opacity-0 scale-105',
        )}
        onLoad={() => setIsLoading(false)}
        loading="lazy"
        onError={handleError}
      />
      {/* Subtle overlay on hover */}
      <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors duration-300 rounded-xl" />
    </AspectRatio>
  );
}

export function ImageGallery() {
  return (
    <div className="relative w-full py-10 px-4">
      <div className="mx-auto grid w-full max-w-6xl gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <div className="grid gap-5">
          {col1.map((img, i) => (
            <AnimatedImage
              key={`col1-${i}`}
              src={img.src}
              alt={img.alt}
              ratio={img.ratio}
              placeholder={`https://placehold.co/800x600?text=Clinic+Photo`}
            />
          ))}
        </div>
        <div className="grid gap-5 sm:mt-8">
          {col2.map((img, i) => (
            <AnimatedImage
              key={`col2-${i}`}
              src={img.src}
              alt={img.alt}
              ratio={img.ratio}
              placeholder={`https://placehold.co/800x600?text=Clinic+Photo`}
            />
          ))}
        </div>
        <div className="grid gap-5 lg:mt-16">
          {col3.map((img, i) => (
            <AnimatedImage
              key={`col3-${i}`}
              src={img.src}
              alt={img.alt}
              ratio={img.ratio}
              placeholder={`https://placehold.co/800x600?text=Clinic+Photo`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
