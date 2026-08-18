import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePWAInstall } from '@/hooks/usePWAInstall';
import pwaIcon from '@/assets/ner_service_logo.png.asset.json';

const InstallBanner = () => {
  const { canInstall, install, isStandalone } = usePWAInstall();
  const [dismissed, setDismissed] = useState(() => {
    const ts = localStorage.getItem('install-banner-dismissed');
    if (!ts) return false;
    return Date.now() - Number(ts) < 24 * 60 * 60 * 1000;
  });

  if (isStandalone || dismissed) return null;

  const dismiss = () => {
    localStorage.setItem('install-banner-dismissed', String(Date.now()));
    setDismissed(true);
  };

  return (
    <div className="animate-fade-in install-banner-mobile-opt" style={{
      margin: '16px auto',
      maxWidth: 600,
      background: 'linear-gradient(135deg, hsl(var(--blue)), hsl(var(--blue)) 60%, hsl(var(--green)))',
      borderRadius: 14,
      padding: '16px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      color: '#fff',
      position: 'relative',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img 
          src={pwaIcon.url} 
          alt="App Icon" 
          style={{ width: 42, height: 42, borderRadius: 8, objectFit: 'contain' }} 
        />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--fd)', fontWeight: 800, fontSize: 15, marginBottom: 2 }}>
          Instale o App
        </div>
        <div style={{ fontSize: 13, opacity: 0.9 }}>
          Acesso rápido, notificações e uso offline
        </div>
      </div>
      {canInstall ? (
        <button
          onClick={install}
          className="hover-scale"
          style={{
            background: '#fff',
            color: 'hsl(var(--blue))',
            border: 'none',
            borderRadius: 8,
            padding: '8px 16px',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          Instalar
        </button>
      ) : (
        <Link
          to="/instalar"
          className="hover-scale"
          style={{
            background: '#fff',
            color: 'hsl(var(--blue))',
            borderRadius: 8,
            padding: '8px 16px',
            fontWeight: 700,
            fontSize: 13,
            textDecoration: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          Ver como
        </Link>
      )}
      <button
        onClick={dismiss}
        aria-label="Fechar"
        style={{
          position: 'absolute',
          top: 6,
          right: 8,
          background: 'none',
          border: 'none',
          color: 'rgba(255,255,255,0.7)',
          fontSize: 18,
          cursor: 'pointer',
          lineHeight: 1,
        }}
      >
        ✕
      </button>
    </div>
  );
};

export default InstallBanner;
