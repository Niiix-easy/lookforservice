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
    if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
  } catch { /* silent fallback */ }
};

const checkSoundEnabled = async (userId: string): Promise<boolean> => {
  try {
    const { data } = await (supabase as any)
      .from('notification_preferences')
      .select('sound_enabled')
      .eq('user_id', userId)
      .maybeSingle();
    return data?.sound_enabled !== false; // default true
  } catch {
    return true;
  }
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
      if (newCount > prevCount.current && prevCount.current >= 0) {
        const soundOn = await checkSoundEnabled(userId);
        if (soundOn) playNotifSound();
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
