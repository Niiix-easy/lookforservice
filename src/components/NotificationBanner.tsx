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
  }, [user]);

  const dismiss = async (id: string) => {
    await supabase.from('notifications').update({ read: true }).eq('id', id);
    setNotifications(n => n.filter(x => x.id !== id));
  };

  if (!notifications.length) return null;

  const typeStyles: Record<string, string> = {
    billing: 'border-left: 4px solid hsl(var(--amber)); background: hsl(var(--ambers))',
    warning: 'border-left: 4px solid hsl(var(--red)); background: hsl(var(--reds))',
    success: 'border-left: 4px solid hsl(var(--green)); background: hsl(var(--greens))',
    info: 'border-left: 4px solid hsl(var(--blue)); background: hsl(var(--blues))',
  };

  return (
    <div style={{ padding: '0 16px', maxWidth: 900, margin: '0 auto' }}>
      {notifications.map(n => (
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
            ...Object.fromEntries(
              (typeStyles[n.type] || typeStyles.info).split(';').map(s => {
                const [k, v] = s.split(':').map(x => x.trim());
                return [k.replace(/-([a-z])/g, (_, c) => c.toUpperCase()), v];
              })
            ),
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
      ))}
    </div>
  );
};

export default NotificationBanner;
