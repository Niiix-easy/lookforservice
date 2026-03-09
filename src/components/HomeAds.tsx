import { useApp } from '@/contexts/AppContext';

const HomeAds = () => {
  const { ads } = useApp();
  const active = ads.filter(a => a.status === 'active');

  if (!active.length) return null;

  return (
    <div className="sec">
      <div className="s-lbl">Parceiros & Anunciantes</div>
      <h2 className="s-t">Quem anuncia na plataforma</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: 16,
        marginTop: 20,
      }}>
        {active.map(ad => (
          <a
            key={ad.id}
            href={ad.url}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'block',
              background: 'hsl(var(--white))',
              border: '1px solid hsl(var(--paper3))',
              borderRadius: 14,
              overflow: 'hidden',
              textDecoration: 'none',
              color: 'inherit',
              transition: 'transform .15s, box-shadow .15s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
              (e.currentTarget as HTMLElement).style.boxShadow = 'var(--sh)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'none';
              (e.currentTarget as HTMLElement).style.boxShadow = 'none';
            }}
          >
            {ad.logo ? (
              <img
                src={ad.logo}
                alt={ad.co}
                style={{ width: '100%', height: 140, objectFit: 'cover' }}
              />
            ) : (
              <div style={{
                height: 140,
                background: 'linear-gradient(135deg, hsl(var(--blue)) 0%, hsl(var(--green)) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 32,
                color: '#fff',
                fontFamily: 'var(--fd)',
                fontWeight: 800,
              }}>
                {ad.co.substring(0, 2).toUpperCase()}
              </div>
            )}
            <div style={{ padding: '12px 16px' }}>
              <div style={{
                fontSize: 11,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '.5px',
                color: 'hsl(var(--blue))',
                marginBottom: 4,
              }}>
                {ad.co}
              </div>
              <div style={{
                fontSize: 15,
                fontWeight: 700,
                fontFamily: 'var(--fd)',
                lineHeight: 1.3,
                marginBottom: 6,
              }}>
                {ad.title}
              </div>
              {ad.desc && (
                <div style={{
                  fontSize: 13,
                  color: 'hsl(var(--ink3))',
                  lineHeight: 1.4,
                  marginBottom: 8,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}>
                  {ad.desc}
                </div>
              )}
              <span style={{
                fontSize: 12,
                fontWeight: 700,
                color: 'hsl(var(--blue))',
              }}>
                {ad.cta || 'Saiba mais'} →
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default HomeAds;
