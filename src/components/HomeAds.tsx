import { useState, useEffect, useCallback, useRef } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HomeAds = () => {
  const { ads } = useApp();
  const active = ads.filter(a => a.status === 'active');
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef<number | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const velocityRef = useRef(0);
  const lastX = useRef(0);
  const lastTime = useRef(0);

  const count = active.length;

  const next = useCallback(() => {
    if (!count) return;
    setCurrent(c => (c + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    if (!count) return;
    setCurrent(c => (c - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (paused || isDragging || count <= 1) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused, isDragging, count, next]);

  const handleDragStart = (clientX: number) => {
    startX.current = clientX;
    lastX.current = clientX;
    lastTime.current = Date.now();
    velocityRef.current = 0;
    setIsDragging(true);
    setDragOffset(0);
    setPaused(true);
  };

  const handleDragMove = (clientX: number) => {
    if (startX.current === null) return;
    const delta = clientX - startX.current;
    const now = Date.now();
    const dt = now - lastTime.current;
    if (dt > 0) {
      velocityRef.current = (clientX - lastX.current) / dt;
    }
    lastX.current = clientX;
    lastTime.current = now;

    // Resist dragging past edges
    const atEdge = (current === 0 && delta > 0) || (current === count - 1 && delta < 0);
    setDragOffset(atEdge ? delta * 0.3 : delta);
  };

  const handleDragEnd = () => {
    if (startX.current === null) return;
    const threshold = 50;
    const velocityThreshold = 0.3;
    const shouldSwipe = Math.abs(dragOffset) > threshold || Math.abs(velocityRef.current) > velocityThreshold;

    if (shouldSwipe) {
      if (dragOffset < 0 || velocityRef.current < -velocityThreshold) {
        if (current < count - 1) next();
      } else if (dragOffset > 0 || velocityRef.current > velocityThreshold) {
        if (current > 0) prev();
      }
    }
    startX.current = null;
    setDragOffset(0);
    setIsDragging(false);
    setPaused(false);
  };

  if (!count) return null;

  const progress = count > 1 ? dragOffset / (wrapperRef.current?.offsetWidth || 400) : 0;
  const opacity = 1 - Math.abs(progress) * 0.15;

  return (
    <div className="sec">
      <div className="s-lbl">Parceiros & Anunciantes</div>
      <h2 className="s-t">Quem anuncia na plataforma</h2>

      <div
        className="ads-carousel"
        onMouseEnter={() => !isDragging && setPaused(true)}
        onMouseLeave={() => { if (!isDragging) setPaused(false); }}
        // Touch events
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
        onTouchEnd={handleDragEnd}
        // Mouse drag events (desktop swipe)
        onMouseDown={(e) => { e.preventDefault(); handleDragStart(e.clientX); }}
        onMouseMove={(e) => { if (isDragging) handleDragMove(e.clientX); }}
        onMouseUp={handleDragEnd}
        onMouseLeave={() => { if (isDragging) handleDragEnd(); else setPaused(false); }}
        style={{ cursor: isDragging ? 'grabbing' : count > 1 ? 'grab' : 'default', userSelect: 'none' }}
      >
        {count > 1 && (
          <button className="ads-arrow ads-arrow-l" onClick={prev} aria-label="Anterior">
            <ChevronLeft size={20} />
          </button>
        )}

        <div className="ads-track-wrapper" ref={wrapperRef}>
          <div
            className="ads-track"
            style={{
              transform: `translateX(calc(-${current * 100}% + ${dragOffset}px))`,
              transition: isDragging ? 'none' : 'transform .45s cubic-bezier(.25,.8,.25,1)',
              opacity,
            }}
          >
            {active.map((ad, i) => (
              <a
                key={ad.id}
                href={isDragging ? undefined : ad.url}
                target="_blank"
                rel="noreferrer"
                className="ads-slide"
                onClick={(e) => { if (isDragging) e.preventDefault(); }}
                style={{
                  transform: i === current ? `scale(${1 - Math.abs(progress) * 0.02})` : 'scale(1)',
                  transition: isDragging ? 'none' : 'transform .45s cubic-bezier(.25,.8,.25,1)',
                }}
              >
                {ad.logo ? (
                  <img src={ad.logo} alt={ad.co} className="ads-slide-img" draggable={false} />
                ) : (
                  <div className="ads-slide-ph">
                    {ad.co.substring(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="ads-slide-body">
                  <div className="ads-slide-co">{ad.co}</div>
                  <div className="ads-slide-title">{ad.title}</div>
                  {ad.desc && <div className="ads-slide-desc">{ad.desc}</div>}
                  <span className="ads-slide-cta">{ad.cta || 'Saiba mais'} →</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {count > 1 && (
          <button className="ads-arrow ads-arrow-r" onClick={next} aria-label="Próximo">
            <ChevronRight size={20} />
          </button>
        )}
      </div>

      {count > 1 && (
        <div className="ads-dots">
          {active.map((_, i) => (
            <button
              key={i}
              className={`ads-dot ${i === current ? 'on' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Anúncio ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomeAds;
