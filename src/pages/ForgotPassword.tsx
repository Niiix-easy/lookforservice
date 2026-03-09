import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import logo from '@/assets/logo.png';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const doReset = async () => {
    if (!email || !email.includes('@')) { setError('Informe um e-mail válido.'); return; }
    setLoading(true);
    setError('');
    const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/redefinir-senha`,
    });
    setLoading(false);
    if (err) { setError(err.message || 'Erro ao enviar e-mail.'); return; }
    setSent(true);
  };

  return (
    <div className="auth">
      <div className="auth-c">
        <img src={logo} alt="Look For Service" style={{ height: 70, margin: '0 auto 16px', display: 'block' }} />
        <h2 className="auth-t">Recuperar senha</h2>
        {sent ? (
          <div>
            <div className="alert a-ok">📧 E-mail enviado! Verifique sua caixa de entrada e clique no link para redefinir sua senha.</div>
            <div style={{ marginTop: 14, textAlign: 'center', fontSize: 13, color: 'hsl(var(--ink3))' }}>
              <Link to="/login" style={{ color: 'hsl(var(--blue))', fontWeight: 600 }}>← Voltar ao login</Link>
            </div>
          </div>
        ) : (
          <>
            <p className="auth-s">Informe seu e-mail para receber o link de redefinição</p>
            {error && <div className="alert a-err">{error}</div>}
            <div className="fg">
              <label className="fl">E-mail</label>
              <input className="fi" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" onKeyDown={e => e.key === 'Enter' && doReset()} />
            </div>
            <button className="btn-block" onClick={doReset} disabled={loading}>
              {loading ? 'Enviando…' : 'Enviar link de redefinição →'}
            </button>
            <div style={{ marginTop: 14, textAlign: 'center', fontSize: 13, color: 'hsl(var(--ink3))' }}>
              <Link to="/login" style={{ color: 'hsl(var(--blue))', fontWeight: 600 }}>← Voltar ao login</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
