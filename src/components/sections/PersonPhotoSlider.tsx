import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PersonPhotoSliderProps {
  photos: string[];
  alt: string;
  tone: 'pink' | 'cyan';
}

/** Small manual slider used inside the founder bio modal to browse several
 * photos of the same person — prev/next arrows + dot indicators. */
export function PersonPhotoSlider({ photos, alt, tone }: PersonPhotoSliderProps) {
  const [index, setIndex] = useState(0);

  if (photos.length === 0) return null;

  const accent = tone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)';
  const goTo = (i: number) => setIndex((i + photos.length) % photos.length);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '4 / 3',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        background: 'var(--black-1)',
        marginBottom: '1.75rem',
      }}
    >
      <img key={photos[index]} src={photos[index]} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />

      {photos.length > 1 && (
        <>
          <button
            onClick={() => goTo(index - 1)}
            aria-label="Previous"
            style={{
              position: 'absolute',
              top: '50%',
              left: '0.6rem',
              transform: 'translateY(-50%)',
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-subtle)',
              color: '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => goTo(index + 1)}
            aria-label="Next"
            style={{
              position: 'absolute',
              top: '50%',
              right: '0.6rem',
              transform: 'translateY(-50%)',
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-subtle)',
              color: '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronRight size={18} />
          </button>
          <div
            style={{
              position: 'absolute',
              bottom: '0.75rem',
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              gap: '0.4rem',
            }}
          >
            {photos.map((photo, i) => (
              <button
                key={photo}
                onClick={() => goTo(i)}
                aria-label={`Foto ${i + 1}`}
                style={{
                  width: i === index ? 18 : 7,
                  height: 7,
                  borderRadius: 4,
                  border: 'none',
                  cursor: 'pointer',
                  background: i === index ? accent : 'rgba(255,255,255,0.4)',
                  transition: 'width 0.25s, background 0.25s',
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
