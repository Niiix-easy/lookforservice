import { usePWAInstall } from '@/hooks/usePWAInstall';
import { Link } from 'react-router-dom';
import logoAsset from '@/assets/ner_service_logo.png.asset.json';
const logo = logoAsset.url;
import pwaIcon from '@/assets/ner_service_logo.png.asset.json';

const Install = () => {
  const { canInstall, install } = usePWAInstall();

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isAndroid = /Android/.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches;

  if (isStandalone) {
    return (
      <div className="wrap animate-fade-in" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <img src={logo} alt="NER Service" className="animate-scale-in" style={{ height: 56, margin: '0 auto 16px' }} />
        <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
        <h1 style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 800, marginBottom: 8 }}>App já instalado!</h1>
        <p style={{ color: 'hsl(var(--ink3))', fontSize: 14, maxWidth: 360, margin: '0 auto 20px' }}>
          Você já está usando o NER Service como app instalado.
        </p>
        <Link to="/" className="btn-p hover-scale">Ir para o início →</Link>
      </div>
    );
  }

  const features = [
    { ico: '⚡', title: 'Rápido', desc: 'Abre instantaneamente' },
    { ico: '📴', title: 'Offline', desc: 'Funciona sem internet' },
    { ico: '🔔', title: 'Notificações', desc: 'Receba alertas de vagas' },
  ];

  return (
    <div className="wrap animate-fade-in" style={{ textAlign: 'center', padding: '60px 20px' }}>
      <img src={logo} alt="NER Service" className="animate-scale-in" style={{ height: 56, margin: '0 auto 16px' }} />
      <h1 style={{ fontFamily: 'var(--fd)', fontSize: 24, fontWeight: 800, marginBottom: 8 }}>
        Instalar o App
      </h1>
      <p style={{ color: 'hsl(var(--ink3))', fontSize: 14, maxWidth: 400, margin: '0 auto 24px' }}>
        Instale o NER Service no seu celular para acesso rápido, notificações e uso offline.
      </p>

      {canInstall && (
        <div style={{ marginBottom: 32 }} className="animate-scale-in">
          <button className="btn-p hover-scale" style={{ fontSize: 16, padding: '14px 32px', display: 'inline-flex', alignItems: 'center', gap: 10 }} onClick={install}>
            <img src={pwaIcon.url} alt="" style={{ width: 24, height: 24, borderRadius: 4 }} />
            Instalar agora
          </button>
        </div>
      )}

      {isIOS && !canInstall && (
        <div className="card animate-fade-in" style={{ maxWidth: 400, margin: '0 auto 24px', textAlign: 'left' }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12, fontFamily: 'var(--fd)' }}>📱 Como instalar no iPhone/iPad</div>
          <ol style={{ paddingLeft: 20, fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.8 }}>
            <li>Toque no botão <strong>Compartilhar</strong> (ícone ↑) na barra do Safari</li>
            <li>Role para baixo e toque em <strong>"Adicionar à Tela de Início"</strong></li>
            <li>Toque em <strong>"Adicionar"</strong> no canto superior direito</li>
          </ol>
        </div>
      )}

      {isAndroid && !canInstall && (
        <div className="card animate-fade-in" style={{ maxWidth: 400, margin: '0 auto 24px', textAlign: 'left' }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12, fontFamily: 'var(--fd)' }}>📱 Como instalar no Android</div>
          <ol style={{ paddingLeft: 20, fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.8 }}>
            <li>Toque no <strong>menu ⋮</strong> do navegador (3 pontinhos)</li>
            <li>Toque em <strong>"Adicionar à tela inicial"</strong> ou <strong>"Instalar app"</strong></li>
            <li>Confirme tocando em <strong>"Instalar"</strong></li>
          </ol>
        </div>
      )}

      {!isIOS && !isAndroid && !canInstall && (
        <div className="card animate-fade-in" style={{ maxWidth: 400, margin: '0 auto 24px', textAlign: 'left' }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12, fontFamily: 'var(--fd)' }}>💻 Como instalar no computador</div>
          <p style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.7 }}>
            No Chrome ou Edge, clique no ícone de <strong>instalação</strong> na barra de endereço (ícone ⊕ ou 📥), ou acesse o menu do navegador e selecione <strong>"Instalar Look For Service"</strong>.
          </p>
        </div>
      )}

      <div style={{ marginTop: 16 }}>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
          {features.map((f, i) => (
            <div
              key={f.title}
              className="feat hover-scale animate-fade-in"
              style={{ maxWidth: 160, animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}
            >
              <div className="feat-ico">{f.ico}</div>
              <div className="feat-t">{f.title}</div>
              <div className="feat-d">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <Link to="/" className="btn-s hover-scale animate-fade-in" style={{ marginTop: 12, animationDelay: '300ms', animationFillMode: 'both' }}>← Voltar ao site</Link>
    </div>
  );
};

export default Install;
