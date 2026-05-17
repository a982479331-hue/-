import { useRef, useState, useEffect, useCallback } from 'react';

const galleryImages = [
  { src: '/images/1.jpg', title: 'MINIMAL' },
  { src: '/images/3.jpg', title: 'IMPACT' },
  { src: '/images/4.jpg', title: 'STUDIO' },
  { src: '/images/5.jpg', title: 'CRAFT' },
  { src: '/images/6.jpg', title: 'DESIGN' },
  { src: '/images/2.jpg', title: 'FORMA' },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef({ current: 0, target: 0 });
  const speedRef = useRef(0);
  const skewRef = useRef(0);
  const rafRef = useRef<number>(0);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);
  const imageWidth = 320;
  const gap = 24;

  const [isHovering, setIsHovering] = useState(false);

  const update = useCallback(() => {
    const scroll = scrollRef.current;
    scroll.current = lerp(scroll.current, scroll.target, 0.1);
    speedRef.current = (scroll.target - scroll.current) * 0.001;
    skewRef.current = lerp(skewRef.current, speedRef.current * 8, 0.1);

    const totalWidth = galleryImages.length * (imageWidth + gap);
    const images = trackRef.current?.querySelectorAll('.gallery-item');
    const titles = trackRef.current?.querySelectorAll('.gallery-title');

    if (images) {
      images.forEach((img, i) => {
        const el = img as HTMLElement;
        const current = i * (imageWidth + gap) + scroll.current;
        let modulated = ((current % totalWidth) + totalWidth) % totalWidth;
        if (modulated === 0 && current < 0) modulated = totalWidth;
        el.style.transform = `translate3d(${modulated}px, 0, 0) skewX(${skewRef.current}deg)`;
      });
    }

    if (titles) {
      titles.forEach((title, i) => {
        const el = title as HTMLElement;
        const current = i * (imageWidth + gap) + scroll.current;
        let modulated = ((current % totalWidth) + totalWidth) % totalWidth;
        if (modulated === 0 && current < 0) modulated = totalWidth;
        el.style.transform = `translate3d(${modulated * 0.85}px, 0, 0)`;
      });
    }

    rafRef.current = requestAnimationFrame(update);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafRef.current);
  }, [update]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    isDraggingRef.current = true;
    lastXRef.current = e.clientX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    scrollRef.current.target += deltaX;
  }, []);

  const handlePointerUp = useCallback(() => {
    isDraggingRef.current = false;
  }, []);

  return (
    <section className="relative w-full h-[60vh] bg-[#f4f4f5] overflow-hidden select-none">
      <div className="absolute top-6 left-6 z-20">
        <span
          className="inline-block px-4 py-2 text-[12px] font-medium text-white rounded-full"
          style={{ backgroundColor: 'var(--color-purple)' }}
        >
          Drag to explore
        </span>
      </div>

      <div
        ref={containerRef}
        className="relative w-full h-full cursor-grab active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div ref={trackRef} className="absolute left-0 top-1/2 -translate-y-1/2 h-[70%]" style={{ width: `${galleryImages.length * (imageWidth + gap)}px` }}>
          {galleryImages.map((img, i) => (
            <div key={i} className="absolute top-0 left-0" style={{ width: imageWidth, height: '100%' }}>
              <div
                className="gallery-item absolute inset-0 rounded-[8px] overflow-hidden shadow-md"
                style={{ width: imageWidth }}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover pointer-events-none"
                  draggable={false}
                />
              </div>
              <div
                className="gallery-title absolute top-1/2 left-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap z-10"
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '48px',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.85)',
                  mixBlendMode: 'difference',
                  textShadow: '0 2px 20px rgba(0,0,0,0.3)',
                }}
              >
                {img.title}
              </div>
            </div>
          ))}
        </div>

        {isHovering && (
          <div className="absolute bottom-6 right-6 text-[12px] text-[#52525b] bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full z-20">
            拖拽浏览更多
          </div>
        )}
      </div>
    </section>
  );
}
