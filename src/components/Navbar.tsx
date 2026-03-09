import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { usePWAInstall } from '@/hooks/usePWAInstall';
import { useUnreadNotifications } from '@/hooks/useUnreadNotifications';
import logo from '@/assets/logo.png';
import logo from '@/assets/logo.png';

const Navbar = () => {
  const { user, profile, userRole, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { canInstall, install, isStandalone } = usePWAInstall();
  const unreadCount = useUnreadNotifications(user?.id);

  const isAdmin = userRole === 'admin';
  const profileType = profile?.profile_type || 'candidate';
  const panelPath = isAdmin ? '/admin' : profileType === 'company' ? '/empresa' : '/candidato';
  const roleLabel = isAdmin ? '⚙ Admin' : profileType === 'company' ? 'Empresa' : 'Candidato';
  const avatarUrl = (profile as any)?.avatar_url || '';

  useEffect(() => {
    if (!user) { setUnreadCount(0); return; }

    const fetchCount = async () => {
      const { count } = await supabase
        .from('notifications')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('read', false);
      setUnreadCount(count || 0);
    };
    fetchCount();

    const channel = supabase
      .channel('navbar-notif-count')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'notifications',
        filter: `user_id=eq.${user.id}`,
      }, () => { fetchCount(); })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [user]);

  const handleLogout = async () => {
    await signOut();
    navigate('/');
    setOpen(false);
  };

  return (
    <nav className={`nav${open ? ' menu-open' : ''}`}>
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
          {!isStandalone && (canInstall ? (
            <button className="nav-link" onClick={() => { install(); setOpen(false); }} style={{ fontWeight: 600, color: 'hsl(var(--green))' }}>
              📲 Instalar App
            </button>
          ) : (
            <Link to="/instalar" className="nav-link" onClick={() => setOpen(false)} style={{ fontWeight: 600, color: 'hsl(var(--green))' }}>
              📲 Instalar App
            </Link>
          ))}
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
              {/* Notification bell */}
              <Link
                to={panelPath}
                className="nav-link"
                onClick={() => setOpen(false)}
                style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}
              >
                🔔
                {unreadCount > 0 && (
                  <span style={{
                    position: 'absolute', top: -4, right: -8,
                    background: 'hsl(var(--red, 0 84% 60%))',
                    color: '#fff', fontSize: 10, fontWeight: 700,
                    minWidth: 18, height: 18, borderRadius: 9,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '0 4px',
                  }}>
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Link>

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
