import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import HomeAds from '@/components/HomeAds';
import InstallBanner from '@/components/InstallBanner';
import PushPermission from '@/components/PushPermission';
import SoundToggle from '@/components/SoundToggle';
import { usePWAInstall } from '@/hooks/usePWAInstall';
import { useScrollReveal, useScrollRevealGroup, playTapSound } from '@/hooks/useScrollReveal';
import logo from '@/assets/logo.png';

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
        <div className="hero">
          <div className="hgrid">
            <div>
              <img src={logo} alt="Look For Service" style={{ height: 72, marginBottom: 16 }} />
              <div className="eyebrow">Mato Grosso — MT</div>
              <h1 className="h1">Vagas que chegam<br />via <em>WhatsApp</em></h1>
              <p className="h-desc">
                Candidatos escolhem até 3 categorias e recebem encaminhamento direto ao RH.
                Empresas publicam vagas em minutos.
              </p>
              <div className="h-acts">
                <Link to="/cadastro" className="btn-p" onClick={playTapSound}>Começar grátis →</Link>
                <Link to="/vagas" className="btn-s" onClick={playTapSound}>Ver vagas abertas</Link>
              </div>
            </div>
            <div className="hcard">
              <div className="hcard-l">Plataforma em números</div>
              <div className="hsg">
                <div className="hs blue"><div className="hs-n">11</div><div className="hs-l">Categorias</div></div>
                <div className="hs"><div className="hs-n">15</div><div className="hs-l">Cidades MT</div></div>
                <div className="hs"><div className="hs-n">3×</div><div className="hs-l">Encam./dia</div></div>
                <div className="hs"><div className="hs-n">1 clique</div><div className="hs-l">Direto ao RH</div></div>
              </div>
            </div>
          </div>
        </div>
        <InstallBanner />
        <PushPermission />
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
              <div className="cta-d">11 categorias · 15 cidades do MT · encaminhamento em 1 clique</div>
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
