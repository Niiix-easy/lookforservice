import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';

const Navbar = () => {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setOpen(false);
  };

  const roleLabel: Record<string, string> = { candidate: 'Candidato', company: 'Empresa', admin: '⚙ Admin' };

  const panelPath = user?.role === 'admin' ? '/admin' : user?.role === 'candidate' ? '/candidato' : '/empresa';

  return (
    <nav className="nav">
      <div className="nav-in">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-dot" />
          Look For Service
        </Link>

        {/* Hamburger */}
        <button className="nav-ham" onClick={() => setOpen(!open)} aria-label="Menu">
          <span className={`ham-line ${open ? 'open' : ''}`} />
          <span className={`ham-line ${open ? 'open' : ''}`} />
          <span className={`ham-line ${open ? 'open' : ''}`} />
        </button>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          <Link to="/vagas" className="nav-link" onClick={() => setOpen(false)}>Vagas</Link>
          <Link to="/anunciar" className="nav-adv" onClick={() => setOpen(false)}>📣 Anunciar</Link>
          {user && (
            <Link to={panelPath} className="nav-link" onClick={() => setOpen(false)}>Painel</Link>
          )}
          {!user ? (
            <>
              <Link to="/login" className="nav-link" onClick={() => setOpen(false)}>Entrar</Link>
              <Link to="/cadastro" className="nav-btn" onClick={() => setOpen(false)}>Criar conta →</Link>
            </>
          ) : (
            <>
              <span className="nav-role">{roleLabel[user.role]}</span>
              {user.role === 'admin' && (
                <Link to="/admin" className="nav-link" style={{ fontWeight: 700, color: 'hsl(var(--red))' }} onClick={() => setOpen(false)}>
                  ⚙ Admin
                </Link>
              )}
              <button className="nav-link" onClick={handleLogout}>Sair</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
