import { useApp } from '@/contexts/AppContext';
import { useNavigate } from 'react-router-dom';

const SidebarAd = () => {
  const { ads } = useApp();
  const navigate = useNavigate();
  const banners = ads.filter(a => a.status === 'active' && a.fmt === 'banner');

  if (banners.length) {
    const ad = banners[0];
    return (
      <div className="ad-sb" style={{ marginTop: 16 }}>
        <div className="ad-sb-lbl">Publicidade</div>
        <a href={ad.url} target="_blank" rel="noreferrer" style={{ display: 'block' }}>
          {ad.logo ? (
            <img src={ad.logo} style={{ width: '100%', maxHeight: 200, objectFit: 'cover', display: 'block' }} alt="ad" />
          ) : (
            <div className="ad-sb-ph" style={{ height: 110 }}>{ad.co}</div>
          )}
        </a>
      </div>
    );
  }

  return (
    <div className="ad-sb" style={{ marginTop: 16 }}>
      <div className="ad-sb-lbl">Publicidade</div>
      <div className="ad-sb-ph" onClick={() => navigate('/anunciar')} style={{ cursor: 'pointer' }}>
        <div>📣</div>
        <div>Anuncie aqui</div>
        <div style={{ fontSize: 10 }}>Clique para saber mais</div>
      </div>
    </div>
  );
};

export default SidebarAd;
