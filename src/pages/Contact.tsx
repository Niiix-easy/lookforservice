import { useState } from 'react';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [sent, setSent] = useState(false);

  return (
    <div className="page-enter">
      <div className="wrap" style={{ maxWidth: 600, padding: '40px 20px' }}>
        <Link to="/" style={{ fontSize: 13, color: 'hsl(var(--blue))', textDecoration: 'none', marginBottom: 16, display: 'inline-block' }}>
          ← Voltar ao início
        </Link>

        <h1 className="h1" style={{ fontSize: 24, marginBottom: 8 }}>📧 Contato</h1>
        <p style={{ color: 'hsl(var(--ink3))', fontSize: 14, marginBottom: 24 }}>
          Dúvidas, sugestões, parcerias ou problemas? Fale conosco!
        </p>

        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 16px', borderRadius: 10,
              background: 'hsl(var(--blue) / 0.04)', border: '1px solid hsl(var(--paper3))',
            }}>
              <span style={{ fontSize: 24 }}>📧</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>E-mail</div>
                <a href="mailto:neersoftwarebr@gmail.com" style={{ fontSize: 13, color: 'hsl(var(--blue))' }}>
                  neersoftwarebr@gmail.com
                </a>
              </div>
            </div>

            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 16px', borderRadius: 10,
              background: 'hsl(var(--green) / 0.04)', border: '1px solid hsl(var(--paper3))',
            }}>
              <span style={{ fontSize: 24 }}>💬</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>WhatsApp Comercial</div>
                <a
                  href="https://wa.me/5565999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 13, color: 'hsl(var(--green))' }}
                >
                  Enviar mensagem →
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 12 }}>
            ⏱ Horário de Atendimento
          </div>
          <p style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.7 }}>
            Segunda a Sexta: 8h às 18h<br />
            Sábado: 8h às 12h<br />
            <span style={{ color: 'hsl(var(--ink3))' }}>Fuso: Horário de Cuiabá (GMT-4)</span>
          </p>
        </div>

        <div className="card">
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 12 }}>
            🔗 Links Úteis
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link to="/ajuda-notificacoes" style={{ fontSize: 14, color: 'hsl(var(--blue))' }}>
              📲 Ajuda com notificações
            </Link>
            <Link to="/termos" style={{ fontSize: 14, color: 'hsl(var(--blue))' }}>
              📜 Termos de uso
            </Link>
            <Link to="/privacidade" style={{ fontSize: 14, color: 'hsl(var(--blue))' }}>
              🔒 Política de privacidade
            </Link>
            <Link to="/sobre" style={{ fontSize: 14, color: 'hsl(var(--blue))' }}>
              ℹ️ Sobre a plataforma
            </Link>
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

export default Contact;
