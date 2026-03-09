import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import useSEO from '@/hooks/useSEO';

const Contact = () => {
  useSEO({
    title: 'Contato',
    description: 'Entre em contato com a equipe Look For Service. Dúvidas, sugestões, parcerias ou suporte técnico.',
  });

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      toast.error('Preencha todos os campos');
      return;
    }
    if (form.name.length > 100 || form.email.length > 255 || form.message.length > 2000) {
      toast.error('Texto excede o limite permitido');
      return;
    }
    setSending(true);
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });
    setSending(false);
    if (error) {
      toast.error('Erro ao enviar. Tente novamente.');
      return;
    }
    setSent(true);
    toast.success('Mensagem enviada com sucesso!');
  };

  const subjects = [
    'Dúvida sobre a plataforma',
    'Problema técnico',
    'Sugestão de melhoria',
    'Parceria comercial',
    'Denúncia de vaga falsa',
    'Outro',
  ];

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

        {/* Contact info cards */}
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

        {/* Contact Form */}
        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 14 }}>
            ✉️ Enviar mensagem
          </div>

          {sent ? (
            <div style={{
              textAlign: 'center', padding: '32px 16px',
              background: 'hsl(var(--green) / 0.06)', borderRadius: 10,
            }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>✅</div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Mensagem enviada!</div>
              <p style={{ fontSize: 14, color: 'hsl(var(--ink3))' }}>
                Responderemos em até 2 dias úteis pelo e-mail informado.
              </p>
              <button
                onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                className="btn-s"
                style={{ marginTop: 16, fontSize: 13 }}
              >
                Enviar outra mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 4 }}>Nome *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  maxLength={100}
                  placeholder="Seu nome completo"
                  required
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: 8, fontSize: 14,
                    border: '1px solid hsl(var(--paper3))', background: 'hsl(var(--paper))',
                    outline: 'none',
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 4 }}>E-mail *</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  maxLength={255}
                  placeholder="seu@email.com"
                  required
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: 8, fontSize: 14,
                    border: '1px solid hsl(var(--paper3))', background: 'hsl(var(--paper))',
                    outline: 'none',
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 4 }}>Assunto *</label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: 8, fontSize: 14,
                    border: '1px solid hsl(var(--paper3))', background: 'hsl(var(--paper))',
                    outline: 'none',
                  }}
                >
                  <option value="">Selecione o assunto</option>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 4 }}>
                  Mensagem * <span style={{ fontWeight: 400, color: 'hsl(var(--ink3))' }}>({form.message.length}/2000)</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  maxLength={2000}
                  rows={5}
                  placeholder="Descreva sua dúvida, sugestão ou problema..."
                  required
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: 8, fontSize: 14,
                    border: '1px solid hsl(var(--paper3))', background: 'hsl(var(--paper))',
                    outline: 'none', resize: 'vertical', fontFamily: 'inherit',
                  }}
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="btn-p"
                style={{ fontSize: 14, padding: '12px 28px', opacity: sending ? 0.6 : 1 }}
              >
                {sending ? '⏳ Enviando...' : '📨 Enviar mensagem'}
              </button>
            </form>
          )}
        </div>

        {/* Hours */}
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

        {/* Links */}
        <div className="card">
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 12 }}>
            🔗 Links Úteis
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link to="/ajuda-notificacoes" style={{ fontSize: 14, color: 'hsl(var(--blue))' }}>📲 Ajuda com notificações</Link>
            <Link to="/termos" style={{ fontSize: 14, color: 'hsl(var(--blue))' }}>📜 Termos de uso</Link>
            <Link to="/privacidade" style={{ fontSize: 14, color: 'hsl(var(--blue))' }}>🔒 Política de privacidade</Link>
            <Link to="/sobre" style={{ fontSize: 14, color: 'hsl(var(--blue))' }}>ℹ️ Sobre a plataforma</Link>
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
