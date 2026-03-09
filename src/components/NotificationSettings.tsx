import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { usePushNotifications } from '@/hooks/usePushNotifications';
import { supabase } from '@/integrations/supabase/client';

interface NotifPrefs {
  new_jobs: boolean;
  job_updates: boolean;
  referral_status: boolean;
  new_referrals: boolean;
  sound_enabled: boolean;
}

const defaultPrefs: NotifPrefs = {
  new_jobs: true,
  job_updates: true,
  referral_status: true,
  new_referrals: true,
  sound_enabled: true,
};

const NotificationSettings = () => {
  const { user, profile } = useAuth();
  const { permission, isSubscribed, subscribe, loading } = usePushNotifications();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loadingNotifs, setLoadingNotifs] = useState(true);
  const [prefs, setPrefs] = useState<NotifPrefs>(defaultPrefs);
  const [prefsLoading, setPrefsLoading] = useState(true);
  const [prefsSaving, setPrefsSaving] = useState(false);

  const isCompany = profile?.profile_type === 'company';

  useEffect(() => {
    if (!user) return;
    fetchNotifications();
    fetchPrefs();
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

  const fetchPrefs = async () => {
    setPrefsLoading(true);
    const { data } = await (supabase as any)
      .from('notification_preferences')
      .select('*')
      .eq('user_id', user!.id)
      .maybeSingle();
    if (data) {
      setPrefs({
        new_jobs: data.new_jobs,
        job_updates: data.job_updates,
        referral_status: data.referral_status,
        new_referrals: data.new_referrals,
        sound_enabled: data.sound_enabled ?? true,
      });
    }
    setPrefsLoading(false);
  };

  const togglePref = async (key: keyof NotifPrefs) => {
    const newVal = !prefs[key];
    const updated = { ...prefs, [key]: newVal };
    setPrefs(updated);
    setPrefsSaving(true);
    await (supabase as any)
      .from('notification_preferences')
      .upsert({
        user_id: user!.id,
        ...updated,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id' });
    setPrefsSaving(false);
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

  const prefItems = [
    ...(isCompany
      ? [
          { key: 'new_referrals' as keyof NotifPrefs, icon: '📨', label: 'Novos encaminhamentos', desc: 'Quando um candidato se encaminha para sua vaga' },
          { key: 'job_updates' as keyof NotifPrefs, icon: '📝', label: 'Atualizações de vagas', desc: 'Mudanças relevantes em vagas do sistema' },
        ]
      : [
          { key: 'new_jobs' as keyof NotifPrefs, icon: '🆕', label: 'Novas vagas', desc: 'Vagas compatíveis com seu perfil e interesses' },
          { key: 'job_updates' as keyof NotifPrefs, icon: '📝', label: 'Atualizações de vagas', desc: 'Quando uma vaga que você se candidatou é alterada' },
          { key: 'referral_status' as keyof NotifPrefs, icon: '📋', label: 'Status de encaminhamentos', desc: 'Quando o status da sua candidatura muda' },
        ]),
    { key: 'sound_enabled' as keyof NotifPrefs, icon: '🔊', label: 'Som de notificação', desc: 'Tocar som e vibrar ao receber novas notificações' },
  ];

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

      {/* Granular Preferences */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--fd)', fontWeight: 700, fontSize: 16, marginBottom: 12 }}>
          ⚙️ Preferências de Notificação
        </div>
        {prefsLoading ? (
          <div style={{ padding: 12, color: 'hsl(var(--ink3))', fontSize: 13 }}>Carregando...</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {prefItems.map((item) => (
              <div
                key={item.key}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 14px', borderRadius: 10,
                  border: '1px solid hsl(var(--paper3))',
                  background: prefs[item.key] ? 'hsl(var(--blue) / 0.04)' : 'transparent',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
                  <span style={{ fontSize: 18 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: 'hsl(var(--ink3))' }}>{item.desc}</div>
                  </div>
                </div>
                <button
                  onClick={() => togglePref(item.key)}
                  disabled={prefsSaving}
                  style={{
                    width: 44, height: 24, borderRadius: 12, border: 'none',
                    background: prefs[item.key] ? 'hsl(var(--blue))' : 'hsl(var(--paper3))',
                    position: 'relative', cursor: 'pointer', transition: 'background 0.2s',
                    flexShrink: 0,
                  }}
                >
                  <span style={{
                    position: 'absolute', top: 2, left: prefs[item.key] ? 22 : 2,
                    width: 20, height: 20, borderRadius: '50%',
                    background: 'white', transition: 'left 0.2s',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  }} />
                </button>
              </div>
            ))}
            {prefsSaving && (
              <div style={{ fontSize: 11, color: 'hsl(var(--ink3))', textAlign: 'right' }}>Salvando...</div>
            )}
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
