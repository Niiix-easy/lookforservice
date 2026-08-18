import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import HomeAds from '@/components/HomeAds';
import InstallBanner from '@/components/InstallBanner';
import PushPermission from '@/components/PushPermission';
import SoundToggle from '@/components/SoundToggle';
import JobCarousel from '@/components/JobCarousel';
import CompanyCarousel from '@/components/CompanyCarousel';
import { usePWAInstall } from '@/hooks/usePWAInstall';
import { useScrollReveal, useScrollRevealGroup, playTapSound } from '@/hooks/useScrollReveal';
import logoAsset from '@/assets/ner_service_logo.png.asset.json';
const logo = logoAsset.url;
import heroBannerAsset from '@/assets/ner_hero_banner.png.asset.json';
const heroBanner = heroBannerAsset.url;

const Home = () => {
  const { user, profile, userRole, loading } = useAuth();
  const navigate = useNavigate();
  usePWAInstall(true);

  const secRef = useScrollReveal({ sound: true });
  const featRef = useScrollRevealGroup({ sound: true });
  const ctaRef = useScrollReveal({ sound: true });
  const footerRef = useScrollReveal({});

  useEffect(() => {
    if (loading || !user) return;
    if (userRole === 'admin') { navigate('/admin'); return; }
    if (profile?.profile_type === 'company') { navigate('/empresa'); return; }
    if (profile) { navigate('/candidato'); }
  }, [user, profile, userRole, loading, navigate]);

  return (
    <div className="page-enter">
      <div className="wrap">
        <div className="hero" style={{ 
          backgroundImage: `url(${heroBanner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: 24,
          overflow: 'hidden',
          padding: 0,
          marginBottom: 32,
          minHeight: 400,
          display: 'flex',
          alignItems: 'center'
        }}>
          <div style={{ 
            background: 'linear-gradient(90deg, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.4) 100%)',
            width: '100%',
            height: '100%',
            padding: '40px'
          }}>
            <div className="hgrid" style={{ gridTemplateColumns: '1fr' }}>
              <div style={{ maxWidth: 600 }}>
                <img src={logo} alt="NER Service" style={{ height: 60, marginBottom: 16, filter: 'brightness(0) invert(1)' }} />
                <div className="eyebrow" style={{ color: 'hsl(var(--teal))' }}>Recrutamento Internacional & Vistos H-2</div>
                <h1 className="h1" style={{ color: '#fff' }}>NER Service: A oportunidade certa<br />pode mudar <em>tudo</em></h1>
                <p className="h-desc" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Conectamos empresas aos melhores talentos e pessoas às melhores oportunidades sazonais nos EUA, Europa e Canadá.
                </p>
                <div className="h-acts">
                  <Link to="/cadastro" className="btn-p" onClick={playTapSound}>Começar agora →</Link>
                  <Link to="/vagas" className="btn-s" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }} onClick={playTapSound}>Ver vagas</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <InstallBanner />
        <PushPermission />
        
        <JobCarousel title="Vagas do Dia" />
        
        <CompanyCarousel title="Empresas do Dia" />
        <div ref={secRef} className="sec reveal-section">
          <div className="s-lbl">Como funciona</div>
          <h2 className="s-t">Simples, rápido, direto</h2>
          <p className="s-d">Sem burocracia. Cadastre-se, escolha categorias e encaminhe em 1 clique.</p>
          <div ref={featRef} className="fgrid3">
            <div className="feat reveal-item"><div className="feat-ico">🧑‍💼</div><div className="feat-t">Candidato</div><div className="feat-d">Crie perfil, selecione até 3 categorias e veja vagas filtradas por cidade.</div></div>
            <div className="feat reveal-item"><div className="feat-ico">💬</div><div className="feat-t">Encaminhamento</div><div className="feat-d">1 clique gera protocolo único e abre WhatsApp direto com o RH.</div></div>
            <div className="feat reveal-item"><div className="feat-ico">🏢</div><div className="feat-t">Empresa</div><div className="feat-d">Publique vagas, gerencie RH e acompanhe encaminhamentos recebidos.</div></div>
            <div className="feat reveal-item"><div className="feat-ico">🔒</div><div className="feat-t">Segurança</div><div className="feat-d">Fotos privadas, RLS no banco e dados protegidos por política de acesso.</div></div>
            <div className="feat reveal-item"><div className="feat-ico">📊</div><div className="feat-t">Dashboard</div><div className="feat-d">Métricas de encaminhamentos, vagas ativas e histórico com auditoria.</div></div>
            <div className="feat reveal-item"><div className="feat-ico">⚡</div><div className="feat-t">Limite inteligente</div><div className="feat-d">3 encaminhamentos por dia para evitar spam às empresas.</div></div>
          </div>
        </div>
        <HomeAds />
        <div ref={ctaRef} className="sec reveal-section">
          <div className="cta-band">
            <div>
              <div className="cta-t">Pronto para o próximo trabalho?</div>
              <div className="cta-d">Oportunidades sazonais · Vistos H-2A/H-2B · Recrutamento Internacional</div>
            </div>
            <Link to="/cadastro" className="btn-cta" onClick={playTapSound}>Criar conta gratuita →</Link>
          </div>
        </div>
      </div>
      <div ref={footerRef} className="sup-bar reveal-section" style={{ flexWrap: 'wrap', justifyContent: 'center', gap: '4px 8px' }}>
        <Link to="/sobre">Sobre</Link>
        <span>|</span>
        <Link to="/contato">Contato</Link>
        <span>|</span>
        <Link to="/termos">Termos</Link>
        <span>|</span>
        <Link to="/privacidade">Privacidade</Link>
        <span>|</span>
        <Link to="/ajuda-notificacoes">Ajuda — Notificações</Link>
        <span>|</span>
        <Link to="/anunciar">Anunciar</Link>
        <span>|</span>
        <SoundToggle />
      </div>
    </div>
  );
};

export default Home;
