import { Link } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useEffect, useRef } from 'react';
import SoundToggle from '@/components/SoundToggle';

const sections = [
  { t: '1. Aceitação dos Termos', c: 'Ao acessar e usar o Look For Service, você concorda com estes termos de uso. Se não concordar, por favor não utilize a plataforma.' },
  { t: '2. Descrição do Serviço', c: 'O Look For Service é uma plataforma gratuita que conecta candidatos a vagas de trabalho e empresas no estado do Mato Grosso, através de encaminhamento direto via WhatsApp.' },
  { t: '3. Cadastro e Conta', c: 'Para usar funcionalidades completas, é necessário criar uma conta com e-mail válido. Você é responsável por manter a segurança da sua conta e pela veracidade das informações fornecidas.' },
  { t: '4. Uso Adequado', c: 'É proibido: publicar vagas falsas ou enganosas; usar a plataforma para spam ou assédio; tentar acessar contas de terceiros; automatizar ações sem autorização; publicar conteúdo ilegal ou ofensivo.' },
  { t: '5. Vagas e Encaminhamentos', c: 'O Look For Service atua como intermediador. Não garantimos a contratação, não nos responsabilizamos por acordos entre candidatos e empresas, e não verificamos a autenticidade de todas as vagas publicadas.' },
  { t: '6. Notificações', c: 'Ao ativar notificações push, você consente em receber alertas sobre vagas, atualizações e informações relevantes. Você pode desativar a qualquer momento nas configurações.' },
  { t: '7. Propriedade Intelectual', c: 'Todo o conteúdo, design e código do Look For Service são protegidos por direitos autorais. É proibida a reprodução sem autorização.' },
  { t: '8. Limitação de Responsabilidade', c: 'O Look For Service é fornecido "como está". Não garantimos disponibilidade ininterrupta nem nos responsabilizamos por danos diretos ou indiretos decorrentes do uso da plataforma.' },
  { t: '9. Alterações nos Termos', c: 'Reservamo-nos o direito de alterar estes termos a qualquer momento. Alterações significativas serão comunicadas na plataforma.' },
  { t: '10. Contato', c: 'Para dúvidas sobre estes termos: neersoftwarebr@gmail.com' },
];

const RevealCard = ({ t, c }: { t: string; c: string }) => {
  const ref = useScrollReveal({ sound: false });
  return (
    <div ref={ref} className="card reveal-section" style={{ marginBottom: 12 }}>
      <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{t}</div>
      <p style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.7 }}>{c}</p>
    </div>
  );
};

const Terms = () => (
  <div className="page-enter">
    <div className="wrap" style={{ maxWidth: 700, padding: '40px 20px' }}>
      <Link to="/" style={{ fontSize: 13, color: 'hsl(var(--blue))', textDecoration: 'none', marginBottom: 16, display: 'inline-block' }}>
        ← Voltar ao início
      </Link>

      <h1 className="h1" style={{ fontSize: 24, marginBottom: 8 }}>📜 Termos de Uso</h1>
      <p style={{ color: 'hsl(var(--ink3))', fontSize: 13, marginBottom: 24 }}>Última atualização: Março de 2026</p>

      {sections.map((s, i) => (
        <RevealCard key={i} t={s.t} c={s.c} />
      ))}

      <div style={{ textAlign: 'center', marginTop: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <Link to="/" className="btn-p" style={{ fontSize: 14, padding: '12px 28px' }}>
          ← Voltar ao início
        </Link>
        <SoundToggle />
      </div>
    </div>
  </div>
);

export default Terms;
