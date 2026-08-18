import { Link } from 'react-router-dom';
import logo from '@/assets/logo.png';
import useSEO from '@/hooks/useSEO';
import { useScrollReveal, useScrollRevealGroup } from '@/hooks/useScrollReveal';
import SoundToggle from '@/components/SoundToggle';

const About = () => {
  useSEO({
    title: 'Sobre a NER Service',
    description: 'Conheça a NER Service, plataforma líder em recrutamento internacional e vistos H-2. Conectamos talentos brasileiros a oportunidades sazonais globais.',
  });

  const missionRef = useScrollReveal({ sound: true });
  const howRef = useScrollReveal({ sound: true });
  const numbersRef = useScrollRevealGroup({ sound: true });
  const contactRef = useScrollReveal({});

  return (
    <div className="page-enter">
      <div className="wrap" style={{ maxWidth: 700, padding: '40px 20px' }}>
        <Link to="/" style={{ fontSize: 13, color: 'hsl(var(--blue))', textDecoration: 'none', marginBottom: 16, display: 'inline-block' }}>
          ← Voltar ao início
        </Link>

        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <img src={logo} alt="NER Service" style={{ height: 64, marginBottom: 12 }} />
          <h1 className="h1" style={{ fontSize: 24 }}>Sobre a NER Service</h1>
        </div>

        <div ref={missionRef} className="card reveal-section" style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 10 }}>
            🎯 Nossa Missão
          </div>
          <p style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.8 }}>
            Conectar talentos brasileiros a oportunidades internacionais de forma rápida, simples e segura.
            Sem currículos complicados — vagas chegam pelo WhatsApp com um único toque.
          </p>
        </div>

        <div ref={howRef} className="card reveal-section" style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 10 }}>
            🚀 Como funciona
          </div>
          <div style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.8 }}>
            <p><strong>Para candidatos:</strong></p>
            <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>Crie seu perfil escolhendo até 3 categorias de interesse</li>
              <li>Navegue pelas vagas disponíveis nos EUA, Canadá, Europa e Brasil</li>
              <li>Encaminhe-se diretamente para o RH via WhatsApp</li>
              <li>Receba notificações de novas vagas compatíveis</li>
            </ul>
            <p><strong>Para empresas:</strong></p>
            <ul style={{ paddingLeft: 20 }}>
              <li>Publique vagas em minutos</li>
              <li>Receba candidatos diretamente no WhatsApp do RH</li>
              <li>Gerencie encaminhamentos com protocolo único</li>
              <li>Acompanhe tudo pelo painel da empresa</li>
            </ul>
          </div>
        </div>

        <div ref={numbersRef} className="card reveal-section" style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 10 }}>
            📊 Números
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { n: 'Global', l: 'Recrutamento' },
              { n: '11', l: 'Categorias' },
              { n: '100%', l: 'Gratuito' },
              { n: '📱', l: 'App instalável' },
            ].map((s, i) => (
              <div key={i} className="reveal-item" style={{
                textAlign: 'center', padding: '16px 8px', borderRadius: 10,
                background: 'hsl(var(--blue) / 0.04)', border: '1px solid hsl(var(--paper3))',
              }}>
                <div style={{ fontSize: 22, fontWeight: 800, fontFamily: 'var(--fd)' }}>{s.n}</div>
                <div style={{ fontSize: 12, color: 'hsl(var(--ink3))' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div ref={contactRef} className="card reveal-section">
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 10 }}>
            📧 Contato
          </div>
          <p style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.8 }}>
            Dúvidas, sugestões ou parcerias:<br />
            <a href="mailto:neersoftwarebr@gmail.com" style={{ color: 'hsl(var(--blue))' }}>neersoftwarebr@gmail.com</a>
          </p>
        </div>

        <div style={{ textAlign: 'center', marginTop: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <Link to="/" className="btn-p" style={{ fontSize: 14, padding: '12px 28px' }}>
            ← Voltar ao início
          </Link>
          <SoundToggle />
        </div>
      </div>
    </div>
  );
};

export default About;
