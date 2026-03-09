import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable/index';
import logo from '@/assets/logo.png';

const Login = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { user, profile, userRole, loading: authLoading, signIn } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in (wait for role to load)
  useEffect(() => {
    if (authLoading || !user) return;
    if (userRole === null) return;
    if (userRole === 'admin') { navigate('/admin', { replace: true }); return; }
    if (profile?.profile_type === 'company') { navigate('/empresa', { replace: true }); return; }
    if (profile) { navigate('/candidato', { replace: true }); }
  }, [user, profile, userRole, authLoading, navigate]);

  const doLogin = async () => {
    if (!email || !pass) { setError('Preencha e-mail e senha.'); return; }
    setSubmitting(true);
    setError('');
    try {
      const { error: err } = await signIn(email.trim(), pass);
      if (err) { setError('Credenciais inválidas. Verifique e-mail e senha.'); setSubmitting(false); return; }
      const { data: { user: u } } = await supabase.auth.getUser();
      if (u) {
        const { data: roleData } = await supabase.from('user_roles').select('role').eq('user_id', u.id).maybeSingle();
        if (roleData?.role === 'admin') { navigate('/admin'); return; }
        const { data: prof } = await supabase.from('profiles').select('profile_type').eq('user_id', u.id).maybeSingle();
        if (prof?.profile_type === 'company') { navigate('/empresa'); return; }
      }
      navigate('/candidato');
    } catch {
      setError('Erro inesperado. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  const doGoogle = async () => {
    setSubmitting(true);
    const { error } = await lovable.auth.signInWithOAuth('google', {
      redirect_uri: window.location.origin,
    });
    if (error) { setError('Erro ao conectar com Google.'); setSubmitting(false); }
  };

  const doApple = async () => {
    setSubmitting(true);
    const { error } = await lovable.auth.signInWithOAuth('apple', {
      redirect_uri: window.location.origin,
    });
    if (error) { setError('Erro ao conectar com Apple.'); setSubmitting(false); }
  };

  return (
    <div className="auth">
      <div className="auth-c">
        <img src={logo} alt="Look For Service" style={{ height: 80, margin: '0 auto 16px', display: 'block' }} />
        <h2 className="auth-t">Entrar na plataforma</h2>
        <p className="auth-s">Candidato, empresa ou administração</p>
        {error && <div className="alert a-err">{error}</div>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
          <button className="btn-social" onClick={doGoogle} disabled={submitting}>
            <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Entrar com Google
          </button>
          <button className="btn-social" onClick={doApple} disabled={submitting}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
            Entrar com Apple
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 1, background: 'hsl(var(--paper3))' }} />
          <span style={{ fontSize: 12, color: 'hsl(var(--ink4))' }}>ou com e-mail</span>
          <div style={{ flex: 1, height: 1, background: 'hsl(var(--paper3))' }} />
        </div>

        <div className="fg">
          <label className="fl">E-mail</label>
          <input className="fi" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" onKeyDown={e => e.key === 'Enter' && doLogin()} />
        </div>
        <div className="fg">
          <label className="fl">Senha</label>
          <div style={{ position: 'relative' }}>
            <input className="fi" type={showPass ? 'text' : 'password'} value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" onKeyDown={e => e.key === 'Enter' && doLogin()} style={{ paddingRight: 44 }} />
            <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: 'hsl(var(--ink4))' }}>
              {showPass ? '🙈' : '👁'}
            </button>
          </div>
        </div>
        <div style={{ textAlign: 'right', marginBottom: 12 }}>
          <Link to="/esqueci-senha" style={{ fontSize: 13, color: 'hsl(var(--blue))', fontWeight: 500 }}>Esqueceu a senha?</Link>
        </div>
        <button className="btn-block" onClick={doLogin} disabled={submitting}>
          {submitting ? 'Entrando…' : 'Entrar →'}
        </button>
        <div style={{ marginTop: 14, textAlign: 'center', fontSize: 13, color: 'hsl(var(--ink3))' }}>
          Não tem conta? <Link to="/cadastro" style={{ color: 'hsl(var(--blue))', fontWeight: 600 }}>Cadastre-se grátis</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
