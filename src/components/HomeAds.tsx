import { useState, useEffect, useCallback, useRef } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HomeAds = () => {
  const { ads } = useApp();
  const active = ads.filter(a => a.status === 'active');
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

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
    if (paused || count <= 1) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused, count, next]);

  const getWrapperWidth = () => wrapperRef.current?.offsetWidth || 1;

  if (!count) return null;

  return (
    <div className="sec">
      <div className="s-lbl">Parceiros & Anunciantes</div>
      <h2 className="s-t">Quem anuncia na plataforma</h2>

      <div
        className="ads-carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => {
          touchStart.current = e.touches[0].clientX;
          setDragOffset(0);
          setPaused(true);
        }}
        onTouchMove={(e) => {
          if (touchStart.current !== null) {
            const delta = e.touches[0].clientX - touchStart.current;
            setDragOffset(delta);
          }
        }}
        onTouchEnd={() => {
          if (Math.abs(dragOffset) > 50) {
            if (dragOffset < 0) next();
            else prev();
          }
          touchStart.current = null;
          setDragOffset(0);
          setPaused(false);
        }}
      >
        {count > 1 && (
          <button className="ads-arrow ads-arrow-l" onClick={prev} aria-label="Anterior">
            <ChevronLeft size={20} />
          </button>
        )}

        <div className="ads-track-wrapper" ref={wrapperRef}>
          <div
            className="ads-track"
            ref={trackRef}
            style={{
              transform: `translateX(calc(-${current * 100}% + ${dragOffset}px))`,
              transition: dragOffset !== 0 ? 'none' : 'transform .4s cubic-bezier(.4,0,.2,1)',
            }}
          >
            {active.map(ad => (
              <a
                key={ad.id}
                href={ad.url}
                target="_blank"
                rel="noreferrer"
                className="ads-slide"
              >
                {ad.logo ? (
                  <img src={ad.logo} alt={ad.co} className="ads-slide-img" />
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
