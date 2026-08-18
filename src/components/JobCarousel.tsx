import { Link } from 'react-router-dom';
import { playTapSound } from '@/hooks/useScrollReveal';
import { DEMO_JOBS, catN, brl } from '@/lib/constants';

interface JobCarouselProps {
  title: string;
}

const JobCarousel = ({ title }: JobCarouselProps) => {
  // Take last 6 jobs as "Jobs of the day"
  const recentJobs = [...DEMO_JOBS].slice(-6).reverse();

  return (
    <div className="sec">
      <div className="s-lbl">{title}</div>
      <div 
        className="hide-scrollbar" 
        style={{ 
          display: 'flex', 
          gap: 16, 
          overflowX: 'auto', 
          padding: '8px 4px 20px',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {recentJobs.map((job) => (
          <Link 
            key={job.id} 
            to="/vagas" 
            onClick={playTapSound}
            className="card hover-scale"
            style={{ 
              minWidth: 280, 
              flexShrink: 0, 
              scrollSnapAlign: 'start',
              textDecoration: 'none',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: 16,
              background: 'hsl(var(--paper))',
              border: '1px solid hsl(var(--paper3))',
              borderRadius: 12
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <span style={{ 
                  fontSize: 10, 
                  fontWeight: 700, 
                  textTransform: 'uppercase', 
                  color: 'hsl(var(--teal))',
                  background: 'hsl(var(--teal) / 0.1)',
                  padding: '2px 8px',
                  borderRadius: 4
                }}>
                  {catN(job.cat)}
                </span>
                <span style={{ fontSize: 11, color: 'hsl(var(--ink3))' }}>{job.city}</span>
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: 'hsl(var(--ink))', marginBottom: 4, lineHeight: 1.2 }}>
                {job.title}
              </h3>
              <p style={{ fontSize: 12, color: 'hsl(var(--ink2))', marginBottom: 12 }}>{job.co}</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <span style={{ fontWeight: 800, color: 'hsl(var(--blue))' }}>{brl(job.pv)}</span>
              <span className="btn-s" style={{ padding: '4px 12px', fontSize: 11 }}>Detalhes</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default JobCarousel;