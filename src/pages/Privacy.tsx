import { Link } from 'react-router-dom';
import useSEO from '@/hooks/useSEO';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SoundToggle from '@/components/SoundToggle';

const sections = [
  { t: '1. Dados que Coletamos', c: 'Coletamos os dados fornecidos por você no cadastro: nome, e-mail, cidade, WhatsApp, categorias de interesse e tipo de perfil (candidato ou empresa). Também coletamos dados de uso como páginas visitadas e interações.' },
  { t: '2. Como Usamos seus Dados', c: 'Seus dados são usados para: exibir vagas relevantes, permitir encaminhamentos via WhatsApp, enviar notificações sobre vagas e atualizações, melhorar a plataforma e personalizar sua experiência.' },
  { t: '3. Compartilhamento', c: 'Não vendemos seus dados. Seu WhatsApp só é compartilhado com empresas quando você se encaminha para uma vaga. Empresas veem apenas as informações necessárias para o processo seletivo.' },
  { t: '4. Notificações Push', c: 'Ao ativar notificações, armazenamos dados técnicos da inscrição (endpoint, chaves de criptografia) para enviar alertas. Esses dados são excluídos ao desativar as notificações.' },
  { t: '5. Armazenamento e Segurança', c: 'Seus dados são armazenados em servidores seguros com criptografia. Utilizamos Row Level Security (RLS) para garantir que cada usuário acesse apenas seus próprios dados.' },
  { t: '6. Seus Direitos (LGPD)', c: 'Conforme a Lei Geral de Proteção de Dados, você tem direito a: acessar seus dados pessoais, corrigir informações incorretas, solicitar a exclusão dos seus dados, revogar consentimento a qualquer momento.' },
  { t: '7. Cookies', c: 'Utilizamos cookies essenciais para autenticação e funcionamento do app. Não utilizamos cookies de rastreamento de terceiros.' },
  { t: '8. Menores de Idade', c: 'O Look For Service não é destinado a menores de 16 anos. Não coletamos intencionalmente dados de menores.' },
  { t: '9. Alterações', c: 'Esta política pode ser atualizada. Mudanças significativas serão comunicadas na plataforma.' },
  { t: '10. Contato', c: 'Para exercer seus direitos ou dúvidas sobre privacidade: neersoftwarebr@gmail.com' },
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

const Privacy = () => {
  useSEO({
    title: 'Política de Privacidade',
    description: 'Política de privacidade da plataforma Look For Service. Saiba como coletamos, usamos e protegemos seus dados conforme a LGPD.',
  });

  return (
    <div className="page-enter">
      <div className="wrap" style={{ maxWidth: 700, padding: '40px 20px' }}>
        <Link to="/" style={{ fontSize: 13, color: 'hsl(var(--blue))', textDecoration: 'none', marginBottom: 16, display: 'inline-block' }}>
          ← Voltar ao início
        </Link>

        <h1 className="h1" style={{ fontSize: 24, marginBottom: 8 }}>🔒 Política de Privacidade</h1>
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
};

export default Privacy;
