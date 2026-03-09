import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { usePWAInstall } from '@/hooks/usePWAInstall';
import logo from '@/assets/logo.png';

const Navbar = () => {
  const { user, profile, userRole, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { canInstall, install } = usePWAInstall();

  const handleLogout = async () => {
    await signOut();
    navigate('/');
    setOpen(false);
  };

  const isAdmin = userRole === 'admin';
  const profileType = profile?.profile_type || 'candidate';
  const panelPath = isAdmin ? '/admin' : profileType === 'company' ? '/empresa' : '/candidato';
  const roleLabel = isAdmin ? '⚙ Admin' : profileType === 'company' ? 'Empresa' : 'Candidato';
  const avatarUrl = (profile as any)?.avatar_url || '';

  return (
    <nav className="nav">
      <div className="nav-in">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          <img src={logo} alt="Look For Service" style={{ height: 36 }} />
        </Link>

        <button className="nav-ham" onClick={() => setOpen(!open)} aria-label="Menu">
          <span className={`ham-line ${open ? 'open' : ''}`} />
          <span className={`ham-line ${open ? 'open' : ''}`} />
          <span className={`ham-line ${open ? 'open' : ''}`} />
        </button>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          <Link to="/vagas" className="nav-link" onClick={() => setOpen(false)}>Vagas</Link>
          <Link to="/anunciar" className="nav-adv" onClick={() => setOpen(false)}>📣 Anunciar</Link>
          {canInstall && (
            <button className="nav-link" onClick={() => { install(); setOpen(false); }} style={{ fontWeight: 600, color: 'hsl(var(--green))' }}>
              📲 Instalar App
            </button>
          )}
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
              <Link to={panelPath} onClick={() => setOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 6, textDecoration: 'none' }}>
                <div style={{
                  width: 30, height: 30, borderRadius: '50%', overflow: 'hidden',
                  background: 'hsl(var(--paper2))', border: '2px solid hsl(var(--paper3))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span style={{ fontSize: 14 }}>👤</span>
                  )}
                </div>
                <span className="nav-role">{roleLabel}</span>
              </Link>
              {isAdmin && (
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