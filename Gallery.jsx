import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { galleryImages } from '../data/siteData.js';

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  const close = useCallback(() => setSelected(null), []);
  const move = useCallback(
    (direction) => {
      setSelected((current) =>
        current === null
          ? current
          : (current + direction + galleryImages.length) % galleryImages.length,
      );
    },
    [],
  );

  useEffect(() => {
    if (selected === null) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selected, close, move]);

  const current = selected === null ? null : galleryImages[selected];

  return (
    <section id="gallery" className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Inside Mikems Hair"
          copy="Tap any image to view it larger."
        />
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {galleryImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setSelected(index)}
              className="reveal group relative overflow-hidden rounded-[1.5rem] text-left shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label={`View larger: ${image.caption}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 to-transparent p-4 pt-12 text-sm font-medium text-cream">
                {image.caption}
              </span>
            </button>
          ))}
        </div>
      </div>

      {current ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close image"
            className="absolute right-5 top-5 rounded-full border border-white/30 p-2.5 text-cream transition hover:border-gold hover:text-goldLight focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <X size={24} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              move(-1);
            }}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/30 p-2.5 text-cream transition hover:border-gold hover:text-goldLight focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <ChevronLeft size={26} aria-hidden="true" />
          </button>
          <figure className="max-w-3xl" onClick={(event) => event.stopPropagation()}>
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[82svh] w-auto rounded-[1.5rem] object-contain shadow-soft"
            />
            <figcaption className="mt-4 text-center font-medium text-cream">
              {current.caption}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              move(1);
            }}
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/30 p-2.5 text-cream transition hover:border-gold hover:text-goldLight focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <ChevronRight size={26} aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
