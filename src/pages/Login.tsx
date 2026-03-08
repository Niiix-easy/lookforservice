import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const { login } = useApp();
  const navigate = useNavigate();

  const doLogin = () => {
    if (!email || !pass) { setError('Preencha e-mail e senha.'); return; }
    const role = login(email.trim(), pass);
    if (!role) { setError('Credenciais inválidas. Use as contas demo indicadas abaixo.'); return; }
    navigate(role === 'admin' ? '/admin' : role === 'candidate' ? '/candidato' : '/empresa');
  };

  return (
    <div className="auth">
      <div className="auth-c">
        <h2 className="auth-t">Entrar na plataforma</h2>
        <p className="auth-s">Candidato, empresa ou administração</p>
        {error && <div className="alert a-err">{error}</div>}
        <div className="fg">
          <label className="fl">E-mail</label>
          <input className="fi" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" onKeyDown={e => e.key === 'Enter' && doLogin()} />
        </div>
        <div className="fg">
          <label className="fl">Senha</label>
          <input className="fi" type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" onKeyDown={e => e.key === 'Enter' && doLogin()} />
        </div>
        <button className="btn-block" onClick={doLogin}>Entrar →</button>
        <div style={{ marginTop: 14, textAlign: 'center', fontSize: 13, color: 'hsl(var(--ink3))' }}>
          Não tem conta? <Link to="/cadastro" style={{ color: 'hsl(var(--blue))', fontWeight: 600 }}>Cadastre-se grátis</Link>
        </div>
        <div style={{ marginTop: 14, padding: 12, background: 'hsl(var(--paper))', borderRadius: 9, fontSize: 11, color: 'hsl(var(--ink4))', lineHeight: 1.7 }}>
          <strong>Contas demo:</strong><br />
          Candidato: candidato@demo.com / 123456<br />
          Empresa: empresa@demo.com / 123456<br />
          Admin: neersoftwarebr@gmail.com / 25150605T@p
        </div>
      </div>
    </div>
  );
};

export default Login;
