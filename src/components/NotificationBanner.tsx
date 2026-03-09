import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  created_at: string;
}

const NotificationBanner = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    if (!user) return;

    const load = async () => {
      const { data } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', user.id)
        .eq('read', false)
        .order('created_at', { ascending: false })
        .limit(5);
      if (data) setNotifications(data as Notification[]);
    };
    load();

    // Realtime subscription
    const channel = supabase
      .channel('user-notifications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          const newNotif = payload.new as Notification;
          if (!newNotif.read) {
            setNotifications(prev => [newNotif, ...prev].slice(0, 5));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const dismiss = async (id: string) => {
    await supabase.from('notifications').update({ read: true }).eq('id', id);
    setNotifications(n => n.filter(x => x.id !== id));
  };

  if (!notifications.length) return null;

  const typeColors: Record<string, { border: string; bg: string }> = {
    billing: { border: 'hsl(var(--amber, 45 93% 47%))', bg: 'hsl(var(--amber, 45 93% 47%) / 0.1)' },
    warning: { border: 'hsl(var(--red, 0 84% 60%))', bg: 'hsl(var(--red, 0 84% 60%) / 0.1)' },
    success: { border: 'hsl(var(--green, 142 71% 45%))', bg: 'hsl(var(--green, 142 71% 45%) / 0.1)' },
    info: { border: 'hsl(var(--blue, 217 91% 60%))', bg: 'hsl(var(--blue, 217 91% 60%) / 0.1)' },
  };

  return (
    <div style={{ padding: '0 16px', maxWidth: 900, margin: '0 auto' }}>
      {notifications.map(n => {
        const colors = typeColors[n.type] || typeColors.info;
        return (
          <div
            key={n.id}
            style={{
              padding: '12px 16px',
              borderRadius: 10,
              marginBottom: 8,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 12,
              borderLeft: `4px solid ${colors.border}`,
              background: colors.bg,
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{n.title}</div>
              <div style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>{n.message}</div>
              <div style={{ fontSize: 11, color: 'hsl(var(--ink4))', marginTop: 4 }}>
                {new Date(n.created_at).toLocaleString('pt-BR')}
              </div>
            </div>
            <button
              onClick={() => dismiss(n.id)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontSize: 18, padding: 4, color: 'hsl(var(--ink4))',
                flexShrink: 0,
              }}
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default NotificationBanner;
