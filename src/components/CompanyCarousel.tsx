import { playTapSound } from '@/hooks/useScrollReveal';
import { DEMO_JOBS } from '@/lib/constants';

interface CompanyCarouselProps {
  title: string;
}

const CompanyCarousel = ({ title }: CompanyCarouselProps) => {
  // Extract unique companies from demo jobs
  const companies = Array.from(new Set(DEMO_JOBS.map(j => j.co))).map(name => ({
    name,
    logo: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=0f172a&fontFamily=Arial&fontWeight=700`
  })).slice(0, 8);

  return (
    <div className="sec">
      <div className="s-lbl">{title}</div>
      <div 
        className="hide-scrollbar" 
        style={{ 
          display: 'flex', 
          gap: 20, 
          overflowX: 'auto', 
          padding: '12px 4px 24px',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {companies.map((co) => (
          <div 
            key={co.name} 
            onClick={playTapSound}
            className="hover-scale"
            style={{ 
              minWidth: 100, 
              flexShrink: 0, 
              scrollSnapAlign: 'start',
              textAlign: 'center',
              cursor: 'pointer'
            }}
          >
            <div style={{ 
              width: 80, 
              height: 80, 
              margin: '0 auto 8px',
              borderRadius: '50%',
              background: 'hsl(var(--paper2))',
              border: '2px solid hsl(var(--paper3))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              padding: 4
            }}>
              <img src={co.logo} alt={co.name} style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'hsl(var(--ink))', maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {co.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompanyCarousel;