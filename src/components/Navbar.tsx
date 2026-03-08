import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';

const Navbar = () => {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const roleLabel = { candidate: 'Candidato', company: 'Empresa', admin: '⚙ Admin' };

  return (
    <nav className="nav">
      <div className="nav-in">
        <Link to="/" className="logo">
          <span className="logo-dot" />
          Look For Service
        </Link>
        <div className="nav-links">
          <Link to="/vagas" className="nav-link">Vagas</Link>
          <Link to="/anunciar" className="nav-adv">📣 Anunciar</Link>
          {user && (
            <Link
              to={user.role === 'admin' ? '/admin' : user.role === 'candidate' ? '/candidato' : '/empresa'}
              className="nav-link"
            >
              Painel
            </Link>
          )}
          {!user ? (
            <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
              <Link to="/login" className="nav-link">Entrar</Link>
              <Link to="/cadastro" className="nav-btn">Criar conta →</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span className="nav-role">{roleLabel[user.role]}</span>
              {user.role === 'admin' && (
                <Link to="/admin" className="nav-link" style={{ fontWeight: 700, color: 'hsl(var(--red))' }}>
                  ⚙ Admin
                </Link>
              )}
              <button className="nav-link" onClick={handleLogout}>Sair</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
