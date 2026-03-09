import { usePushNotifications } from '@/hooks/usePushNotifications';
import { useAuth } from '@/contexts/AuthContext';

const PushPermission = () => {
  const { user } = useAuth();
  const { permission, isSubscribed, subscribe, loading } = usePushNotifications();

  if (!user || isSubscribed || permission === 'denied') return null;
  if (typeof Notification === 'undefined' || !('serviceWorker' in navigator)) return null;

  return (
    <div className="animate-fade-in" style={{
      margin: '12px auto',
      maxWidth: 600,
      background: 'hsl(var(--paper2))',
      border: '1px solid hsl(var(--paper3))',
      borderRadius: 12,
      padding: '14px 18px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
    }}>
      <div style={{ fontSize: 28, lineHeight: 1 }}>🔔</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 14, marginBottom: 1 }}>
          Ativar notificações
        </div>
        <div style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>
          Receba alertas de novas vagas e atualizações
        </div>
      </div>
      <button
        onClick={subscribe}
        disabled={loading}
        className="btn-p hover-scale"
        style={{ fontSize: 13, padding: '8px 16px', whiteSpace: 'nowrap' }}
      >
        {loading ? '...' : 'Ativar'}
      </button>
    </div>
  );
};

export default PushPermission;
