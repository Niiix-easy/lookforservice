import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

const statusLabels: Record<string, string> = {
  sent: '📤 Enviado',
  attended: '✅ Atendido',
  closed: '🔒 Encerrado',
  rejected: '❌ Rejeitado',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, serviceKey);

    const { referral_id, old_status, new_status, job_title } = await req.json();

    if (!referral_id || !new_status) {
      return new Response(JSON.stringify({ error: 'referral_id and new_status required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get referral to find the candidate
    const { data: referral } = await supabase
      .from('referrals')
      .select('candidate_id, job_id, protocol')
      .eq('id', referral_id)
      .single();

    if (!referral) {
      return new Response(JSON.stringify({ error: 'Referral not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get job title if not provided
    let title = job_title;
    if (!title) {
      const { data: job } = await supabase
        .from('jobs')
        .select('title')
        .eq('id', referral.job_id)
        .single();
      title = job?.title || 'Vaga';
    }

    // Check if candidate has referral_status preference disabled
    const { data: pref } = await supabase
      .from('notification_preferences')
      .select('referral_status')
      .eq('user_id', referral.candidate_id)
      .maybeSingle();

    if (pref && pref.referral_status === false) {
      return new Response(JSON.stringify({ notified: false, reason: 'opted out' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const statusLabel = statusLabels[new_status] || new_status;
    const oldLabel = statusLabels[old_status] || old_status || '—';

    // Create in-app notification for the candidate
    await supabase.from('notifications').insert({
      user_id: referral.candidate_id,
      title: `${statusLabel} — Status atualizado`,
      message: `Seu encaminhamento para "${title}" (${referral.protocol}) mudou de ${oldLabel} para ${statusLabel}.`,
      type: 'status_update',
    });

    // Send push notification
    let pushSent = 0;
    try {
      const { data } = await supabase.functions.invoke('send-push', {
        body: {
          user_id: referral.candidate_id,
          title: `${statusLabel} — Status atualizado`,
          body: `Encaminhamento para "${title}" agora é ${statusLabel}`,
          url: '/candidato',
          tag: `status-${referral_id}`,
        },
      });
      if (data?.sent > 0) pushSent = data.sent;
    } catch (e) {
      console.error('Push to candidate failed:', e);
    }

    return new Response(JSON.stringify({ notified: true, pushSent }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('notify-status-change error:', err);
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
