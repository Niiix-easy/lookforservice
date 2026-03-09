import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';

const playNotifSound = () => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.3);
    // Vibrate if supported
    if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
  } catch { /* silent fallback */ }
};

export const useUnreadNotifications = (userId: string | undefined) => {
  const [count, setCount] = useState(0);
  const prevCount = useRef(-1);

  useEffect(() => {
    if (!userId) { setCount(0); prevCount.current = -1; return; }

    const fetchCount = async () => {
      const { count: c } = await supabase
        .from('notifications')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('read', false);
      const newCount = c || 0;
      // Play sound only when count increases (new notification arrived)
      if (newCount > prevCount.current && prevCount.current >= 0) {
        playNotifSound();
      }
      prevCount.current = newCount;
      setCount(newCount);
    };
    fetchCount();

    const channel = supabase
      .channel(`unread-${userId}`)
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'notifications',
        filter: `user_id=eq.${userId}`,
      }, () => fetchCount())
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [userId]);

  return count;
};
