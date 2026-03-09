import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import logo from '@/assets/logo.png';

const ResetPassword = () => {
  const [pass, setPass] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [valid, setValid] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check for recovery token in URL hash
    const hash = window.location.hash;
    if (hash.includes('type=recovery')) {
      setValid(true);
    } else {
      // Also check if user has an active session from recovery link
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session) setValid(true);
      });
    }
  }, []);

  const doReset = async () => {
    if (pass.length < 6) { setError('Senha mínima: 6 caracteres.'); return; }
    if (pass !== confirm) { setError('As senhas não coincidem.'); return; }
    setLoading(true);
    setError('');
    const { error: err } = await supabase.auth.updateUser({ password: pass });
    setLoading(false);
    if (err) { setError(err.message || 'Erro ao redefinir senha.'); return; }
    setSuccess(true);
    setTimeout(() => navigate('/login'), 3000);
  };

  if (!valid) {
    return (
      <div className="auth">
        <div className="auth-c">
          <h2 className="auth-t">Link inválido</h2>
          <p className="auth-s">Este link de redefinição expirou ou é inválido. Solicite um novo.</p>
          <button className="btn-block" onClick={() => navigate('/esqueci-senha')}>Solicitar novo link →</button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth">
      <div className="auth-c">
        <h2 className="auth-t">Redefinir senha</h2>
        {success ? (
          <div className="alert a-ok">✅ Senha redefinida! Redirecionando ao login…</div>
        ) : (
          <>
            <p className="auth-s">Digite sua nova senha</p>
            {error && <div className="alert a-err">{error}</div>}
            <div className="fg">
              <label className="fl">Nova senha</label>
              <div style={{ position: 'relative' }}>
                <input className="fi" type={show ? 'text' : 'password'} value={pass} onChange={e => setPass(e.target.value)} placeholder="mínimo 6 caracteres" style={{ paddingRight: 44 }} />
                <button type="button" onClick={() => setShow(!show)} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: 'hsl(var(--ink4))' }}>
                  {show ? '🙈' : '👁'}
                </button>
              </div>
            </div>
            <div className="fg">
              <label className="fl">Confirmar senha</label>
              <input className="fi" type={show ? 'text' : 'password'} value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="repita a senha" onKeyDown={e => e.key === 'Enter' && doReset()} />
            </div>
            <button className="btn-block" onClick={doReset} disabled={loading}>
              {loading ? 'Redefinindo…' : 'Redefinir senha →'}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
