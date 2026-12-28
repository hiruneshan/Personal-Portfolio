import { useEffect, useRef } from 'react';

// Muted demo clip. It downloads and plays only while on screen; with reduced motion it waits for a click.
export default function Demo({ src, poster, label, className }) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const video = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {}); // autoplay blocked: the poster and controls remain
      else video.pause();
    }, { threshold: 0.3 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref} className={className} src={src} poster={poster} aria-label={label}
      width={1910} height={1200} preload="none" muted loop playsInline controls
    />
  );
}
