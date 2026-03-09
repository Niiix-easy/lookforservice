import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { lovable } from '@/integrations/lovable/index';
import logo from '@/assets/logo.png';

const Register = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState<'candidate' | 'company'>('candidate');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const doRegister = async () => {
    if (!email || !pass) { setError('Preencha e-mail e senha.'); return; }
    if (!email.includes('@')) { setError('E-mail inválido.'); return; }
    if (pass.length < 6) { setError('Senha mínima: 6 caracteres.'); return; }
    setLoading(true);
    setError('');
    const { error: err } = await signUp(email.trim(), pass, role);
    setLoading(false);
    if (err) { setError(err.message || 'Erro ao criar conta.'); return; }
    // Wait briefly for auth state to propagate, then redirect
    setTimeout(() => {
      navigate(role === 'candidate' ? '/candidato' : '/empresa');
    }, 500);
  };

  const doGoogle = async () => {
    setLoading(true);
    const { error } = await lovable.auth.signInWithOAuth('google', {
      redirect_uri: window.location.origin,
    });
    if (error) { setError('Erro ao conectar com Google.'); setLoading(false); }
  };

  return (
    <div className="auth">
      <div className="auth-c">
        <img src={logo} alt="Look For Service" style={{ height: 70, margin: '0 auto 16px', display: 'block' }} />
        <h2 className="auth-t">Criar conta</h2>
        <p className="auth-s">Escolha seu tipo de acesso</p>

        <button className="btn-social" onClick={doGoogle} disabled={loading} style={{ width: '100%', marginBottom: 16 }}>
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
          Criar conta com Google
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ flex: 1, height: 1, background: 'hsl(var(--paper3))' }} />
          <span style={{ fontSize: 12, color: 'hsl(var(--ink4))' }}>ou com e-mail</span>
          <div style={{ flex: 1, height: 1, background: 'hsl(var(--paper3))' }} />
        </div>

        <div className="rtabs">
          <button className={`rtab ${role === 'candidate' ? 'on' : ''}`} onClick={() => setRole('candidate')}>🧑‍💼 Candidato</button>
          <button className={`rtab ${role === 'company' ? 'on' : ''}`} onClick={() => setRole('company')}>🏢 Empresa</button>
        </div>
        {error && <div className="alert a-err">{error}</div>}
        <div className="fg">
          <label className="fl">E-mail</label>
          <input className="fi" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" />
        </div>
        <div className="fg">
          <label className="fl">Senha</label>
          <div style={{ position: 'relative' }}>
            <input className="fi" type={showPass ? 'text' : 'password'} value={pass} onChange={e => setPass(e.target.value)} placeholder="mínimo 6 caracteres" style={{ paddingRight: 44 }} />
            <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: 'hsl(var(--ink4))' }}>
              {showPass ? '🙈' : '👁'}
            </button>
          </div>
        </div>
        <button className="btn-block" onClick={doRegister} disabled={loading}>
          {loading ? 'Criando…' : 'Criar conta →'}
        </button>
        <div style={{ marginTop: 14, textAlign: 'center', fontSize: 13, color: 'hsl(var(--ink3))' }}>
          Já tem conta? <Link to="/login" style={{ color: 'hsl(var(--blue))', fontWeight: 600 }}>Entrar</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
