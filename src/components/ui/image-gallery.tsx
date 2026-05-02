'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { useInView } from 'framer-motion';
import { AspectRatio } from '@/components/ui/aspect-ratio';

// Real gallery images from the clinic
const GALLERY_IMAGES = [
  { src: '/images/gallery/ff65b1805bb8b4c720884130602d3d62.jpg', ratio: 4/3, alt: 'Clinic procedure 1' },
  { src: '/images/gallery/5d21a1f9ebee13c4932dae01b70daedc.jpg', ratio: 3/4, alt: 'Clinic interior 1' },
  { src: '/images/gallery/798e0021ae49c6e3830c8ea662d93916.jpg', ratio: 4/3, alt: 'Dental treatment' },
  { src: '/images/gallery/39c9fa3f4a056adde0232bbafcb68b3e.jpg', ratio: 3/4, alt: 'Doctor at work' },
  { src: '/images/gallery/34c867a60085e729da647054b931d6ea.jpg', ratio: 4/3, alt: 'Clinic setup' },
  { src: '/images/gallery/464b655ab8d6be792b4a28030769a464.jpg', ratio: 1/1, alt: 'Patient care' },
  { src: '/images/gallery/6d8a855e2b6b4ed5114086e2a61ea0be.jpg', ratio: 4/3, alt: 'Dental equipment' },
  { src: '/images/gallery/886bf73ea0bc6278e666fe21a1d4f76c.jpg', ratio: 3/4, alt: 'Clinic room' },
  { src: '/images/gallery/864c77472fa5959fe88061b7415ba555.jpg', ratio: 4/3, alt: 'Medical procedure' },
  { src: '/images/gallery/4e958c17637a90249c7a01a797501d02.jpg', ratio: 3/4, alt: 'Dental checkup' },
  { src: '/images/gallery/6c5bd6aacb7623b4e5bb7386543584af.jpg', ratio: 4/3, alt: 'Clinic area 1' },
  { src: '/images/gallery/6d5d0f7e03c4968635ed68d4a7220c0d.jpg', ratio: 1/1, alt: 'Treatment room' },
  { src: '/images/gallery/d96d4059f700d91539dbe0aa7443cb76.jpg', ratio: 4/3, alt: 'Clinic photo' },
  { src: '/images/gallery/d77885a9f05b54e124a0e711a9ac9ca9.jpg', ratio: 3/4, alt: 'Dental care' },
  { src: '/images/gallery/bae72cef7f1adf3f567ccae8d552298a.jpg', ratio: 4/3, alt: 'Clinic area 2' },
  { src: '/images/gallery/c571ad6db35f97407440f2bfd9621e36.jpg', ratio: 1/1, alt: 'Medical equipment' },
  { src: '/images/gallery/ed76d7b6d7b959593e2fcbd430bc372c.jpg', ratio: 4/3, alt: 'Dental session' },
  { src: '/images/gallery/a8fb627136dc3758dba813583abfa8db.jpg', ratio: 3/4, alt: 'Clinic snapshot' },
  { src: '/images/gallery/875ad1c4d4beda9a04fee8d6c0e898dd.jpg', ratio: 4/3, alt: 'Clinic view' },
  { src: '/images/gallery/ba0137684d33f6a23cfce5332730fb3f.jpg', ratio: 1/1, alt: 'Dental tools' },
  { src: '/images/gallery/b2ecc7c203d55b9745cdad3d5ea6fc71.jpg', ratio: 4/3, alt: 'Clinic space' },
  { src: '/images/gallery/0ed41a69e84bf160533b892f3614926c.jpg', ratio: 3/4, alt: 'Patient visit' },
  { src: '/images/gallery/190b7a24179bbdd5240aac382032878f.jpg', ratio: 4/3, alt: 'Dental care 2' },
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
