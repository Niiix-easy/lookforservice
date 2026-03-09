import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { usePushNotifications } from '@/hooks/usePushNotifications';
import { supabase } from '@/integrations/supabase/client';

const NotificationSettings = () => {
  const { user } = useAuth();
  const { permission, isSubscribed, subscribe, loading } = usePushNotifications();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loadingNotifs, setLoadingNotifs] = useState(true);

  useEffect(() => {
    if (!user) return;
    fetchNotifications();
  }, [user]);

  const fetchNotifications = async () => {
    setLoadingNotifs(true);
    const { data } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user!.id)
      .order('created_at', { ascending: false })
      .limit(20);
    setNotifications(data || []);
    setLoadingNotifs(false);
  };

  const markAllRead = async () => {
    await supabase
      .from('notifications')
      .update({ read: true })
      .eq('user_id', user!.id)
      .eq('read', false);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unsubscribePush = async () => {
    try {
      const reg = await navigator.serviceWorker?.ready;
      const sub = await reg?.pushManager?.getSubscription();
      if (sub) {
        await sub.unsubscribe();
        await (supabase as any).from('push_subscriptions')
          .delete()
          .eq('user_id', user!.id)
          .eq('endpoint', sub.endpoint);
      }
      window.location.reload();
    } catch (e) {
      console.error('Unsubscribe failed:', e);
    }
  };

  if (!user) return null;

  const pushSupported = typeof Notification !== 'undefined' && 'serviceWorker' in navigator;

  return (
    <div className="animate-fade-in">
      {/* Push notification settings */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 12 }}>
          🔔 Notificações Push
        </div>

        {!pushSupported ? (
          <p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>
            Seu navegador não suporta notificações push.
          </p>
        ) : permission === 'denied' ? (
          <div style={{ fontSize: 13, color: 'hsl(var(--red, 0 84% 60%))' }}>
            ❌ Notificações bloqueadas pelo navegador. Acesse as configurações do navegador para desbloquear.
          </div>
        ) : isSubscribed ? (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: 20 }}>✅</span>
              <span style={{ fontSize: 14, fontWeight: 600 }}>Notificações ativadas</span>
            </div>
            <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', marginBottom: 12 }}>
              Você receberá alertas de novas vagas na sua área e atualizações importantes.
            </p>
            <button
              onClick={unsubscribePush}
              className="btn-s"
              style={{ fontSize: 12, padding: '6px 14px' }}
            >
              Desativar notificações
            </button>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', marginBottom: 12 }}>
              Ative para receber alertas de novas vagas na sua área e atualizações.
            </p>
            <button
              onClick={subscribe}
              disabled={loading}
              className="btn-p hover-scale"
              style={{ fontSize: 13, padding: '10px 20px' }}
            >
              {loading ? 'Ativando...' : '🔔 Ativar notificações'}
            </button>
          </div>
        )}
      </div>

      {/* Notification history */}
      <div className="card">
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12,
        }}>
          <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16 }}>
            📋 Histórico
          </div>
          {notifications.some((n) => !n.read) && (
            <button onClick={markAllRead} className="btn-s" style={{ fontSize: 11, padding: '4px 10px' }}>
              Marcar todas como lidas
            </button>
          )}
        </div>

        {loadingNotifs ? (
          <div style={{ textAlign: 'center', padding: 20, color: 'hsl(var(--ink3))' }}>Carregando...</div>
        ) : notifications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 20, color: 'hsl(var(--ink3))', fontSize: 14 }}>
            Nenhuma notificação ainda.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {notifications.map((n) => (
              <div
                key={n.id}
                style={{
                  padding: '10px 14px',
                  borderRadius: 10,
                  background: n.read ? 'transparent' : 'hsl(var(--blue) / 0.06)',
                  border: `1px solid ${n.read ? 'hsl(var(--paper3))' : 'hsl(var(--blue) / 0.15)'}`,
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ fontWeight: n.read ? 400 : 700, fontSize: 14 }}>
                    {n.title}
                  </div>
                  {!n.read && (
                    <span style={{
                      width: 8, height: 8, borderRadius: '50%',
                      background: 'hsl(var(--blue))', flexShrink: 0, marginTop: 4,
                    }} />
                  )}
                </div>
                <div style={{ fontSize: 13, color: 'hsl(var(--ink3))', marginTop: 2 }}>{n.message}</div>
                <div style={{ fontSize: 11, color: 'hsl(var(--ink4, var(--ink3)))', marginTop: 4 }}>
                  {new Date(n.created_at).toLocaleDateString('pt-BR', {
                    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationSettings;
