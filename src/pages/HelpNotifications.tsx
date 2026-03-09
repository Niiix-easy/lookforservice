import { Link } from 'react-router-dom';
import useSEO from '@/hooks/useSEO';

const HelpNotifications = () => {
  useSEO({
    title: 'Ajuda — Notificações Push',
    description: 'Aprenda a ativar e configurar notificações push no Look For Service. Guia para Android, iPhone e Desktop.',
  });

  return (
    <div className="page-enter">
      <div className="wrap" style={{ maxWidth: 700, padding: '40px 20px' }}>
        <Link to="/" style={{ fontSize: 13, color: 'hsl(var(--blue))', textDecoration: 'none', marginBottom: 16, display: 'inline-block' }}>
          ← Voltar ao início
        </Link>

        <h1 className="h1" style={{ fontSize: 26, marginBottom: 8 }}>📲 Central de Ajuda — Notificações</h1>
        <p style={{ color: 'hsl(var(--ink3))', fontSize: 15, marginBottom: 32 }}>
          Tudo que você precisa saber sobre as notificações do Look For Service.
        </p>

        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 10 }}>
            🔔 O que são notificações push?
          </div>
          <p style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.7 }}>
            Notificações push são alertas que aparecem diretamente na tela do seu celular ou computador,
            mesmo quando você não está usando o app. Elas informam sobre:
          </p>
          <ul style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.8, paddingLeft: 20, marginTop: 8 }}>
            <li><strong>🆕 Novas vagas</strong> — Quando uma vaga compatível com seu perfil é publicada</li>
            <li><strong>📝 Atualizações de vagas</strong> — Quando uma vaga que você se candidatou é alterada</li>
            <li><strong>📋 Status de encaminhamentos</strong> — Quando o RH atualiza o status da sua candidatura</li>
            <li><strong>📨 Novos encaminhamentos</strong> — (Empresas) Quando um candidato se encaminha para sua vaga</li>
          </ul>
        </div>

        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 10 }}>
            📱 Como ativar no celular?
          </div>
          <div style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.8 }}>
            <p style={{ fontWeight: 600, marginBottom: 6 }}>Android (Chrome):</p>
            <ol style={{ paddingLeft: 20, marginBottom: 16 }}>
              <li>Instale o app pelo banner "Instalar App" ou pelo menu do Chrome → "Adicionar à tela inicial"</li>
              <li>Abra o app instalado</li>
              <li>Acesse seu Painel → aba <strong>Notificações</strong></li>
              <li>Toque em <strong>"🔔 Ativar notificações"</strong></li>
              <li>Permita quando o navegador solicitar</li>
            </ol>
            <p style={{ fontWeight: 600, marginBottom: 6 }}>iPhone (Safari - iOS 16.4+):</p>
            <ol style={{ paddingLeft: 20, marginBottom: 16 }}>
              <li>No Safari, toque no ícone de compartilhar (↑)</li>
              <li>Selecione "Adicionar à Tela de Início"</li>
              <li>Abra o app pela tela inicial</li>
              <li>Acesse seu Painel → aba <strong>Notificações</strong></li>
              <li>Toque em <strong>"🔔 Ativar notificações"</strong></li>
            </ol>
            <div style={{
              padding: '10px 14px', borderRadius: 10,
              background: 'hsl(var(--amber) / 0.1)', border: '1px solid hsl(var(--amber) / 0.2)',
              fontSize: 13,
            }}>
              ⚠️ <strong>Importante:</strong> No iPhone, push notifications só funcionam se o app foi adicionado à tela inicial (PWA). Não funciona diretamente pelo Safari.
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 10 }}>
            💻 Como ativar no computador?
          </div>
          <div style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.8 }}>
            <ol style={{ paddingLeft: 20 }}>
              <li>Acesse <strong>lookforservice.lovable.app</strong></li>
              <li>Faça login na sua conta</li>
              <li>Vá até seu Painel → aba <strong>Notificações</strong></li>
              <li>Clique em <strong>"🔔 Ativar notificações"</strong></li>
              <li>Permita quando o navegador solicitar</li>
            </ol>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 10 }}>
            ⚙️ Como personalizar as notificações?
          </div>
          <p style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.7 }}>
            Você pode controlar quais tipos de notificação deseja receber:
          </p>
          <ol style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.8, paddingLeft: 20, marginTop: 8 }}>
            <li>Acesse seu Painel → aba <strong>Notificações</strong></li>
            <li>Na seção <strong>"⚙️ Preferências de Notificação"</strong>, use os toggles para ativar/desativar cada tipo</li>
            <li>Use o toggle <strong>"🔊 Som de notificação"</strong> para controlar som e vibração</li>
          </ol>
        </div>

        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 14 }}>
            ❓ Perguntas Frequentes
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { q: 'Bloqueei as notificações sem querer. Como desbloqueio?', a: 'No Android: Configurações do celular → Apps → Chrome → Notificações → Permitir. No desktop: clique no cadeado ao lado da URL no navegador → Notificações → Permitir.' },
              { q: 'As notificações funcionam com o app fechado?', a: 'Sim! As notificações push chegam mesmo com o app fechado, desde que você tenha um navegador com suporte e tenha ativado as permissões.' },
              { q: 'Posso receber notificações no celular e no computador?', a: 'Sim! Basta ativar as notificações em cada dispositivo separadamente. Você receberá os alertas em todos.' },
              { q: 'Como desativo todas as notificações?', a: 'Vá até seu Painel → Notificações → clique em "Desativar notificações". Isso remove a inscrição push do dispositivo atual.' },
              { q: 'As notificações são gratuitas?', a: 'Sim, totalmente gratuitas! Não há custo para receber alertas de vagas e atualizações.' },
            ].map((item, i) => (
              <div key={i} style={{
                padding: '12px 14px', borderRadius: 10,
                border: '1px solid hsl(var(--paper3))',
              }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{item.q}</div>
                <div style={{ fontSize: 13, color: 'hsl(var(--ink3))', lineHeight: 1.6 }}>{item.a}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <Link to="/" className="btn-p" style={{ fontSize: 14, padding: '12px 28px' }}>
            ← Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HelpNotifications;
