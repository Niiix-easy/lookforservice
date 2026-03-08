import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';

const Register = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [role, setRole] = useState<'candidate' | 'company'>('candidate');
  const [error, setError] = useState('');
  const { register } = useApp();
  const navigate = useNavigate();

  const doRegister = () => {
    if (!email || !pass) { setError('Preencha e-mail e senha.'); return; }
    if (!email.includes('@')) { setError('E-mail inválido.'); return; }
    if (pass.length < 6) { setError('Senha mínima: 6 caracteres.'); return; }
    const result = register(email.trim(), pass, role);
    if (result === 'candidate') navigate('/candidato');
    else navigate('/empresa');
  };

  return (
    <div className="auth">
      <div className="auth-c">
        <h2 className="auth-t">Criar conta</h2>
        <p className="auth-s">Escolha seu tipo de acesso</p>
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
          <input className="fi" type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="mínimo 6 caracteres" />
        </div>
        <button className="btn-block" onClick={doRegister}>Criar conta →</button>
        <div style={{ marginTop: 14, textAlign: 'center', fontSize: 13, color: 'hsl(var(--ink3))' }}>
          Já tem conta? <Link to="/login" style={{ color: 'hsl(var(--blue))', fontWeight: 600 }}>Entrar</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
