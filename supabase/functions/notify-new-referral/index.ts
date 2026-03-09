import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, serviceKey);

    const { job_id, candidate_name, protocol } = await req.json();

    if (!job_id) {
      return new Response(JSON.stringify({ error: 'job_id required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get job to find the company owner
    const { data: job } = await supabase
      .from('jobs')
      .select('user_id, title, city')
      .eq('id', job_id)
      .single();

    if (!job) {
      return new Response(JSON.stringify({ error: 'Job not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const companyUserId = job.user_id;
    const name = candidate_name || 'Um candidato';
    const prot = protocol || '';

    // Check if company has new_referrals preference disabled
    const { data: pref } = await supabase
      .from('notification_preferences')
      .select('new_referrals')
      .eq('user_id', companyUserId)
      .maybeSingle();

    if (pref && pref.new_referrals === false) {
      return new Response(JSON.stringify({ notified: false, reason: 'opted out' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Create in-app notification
    await supabase.from('notifications').insert({
      user_id: companyUserId,
      title: '📨 Novo encaminhamento!',
      message: `${name} se candidatou para "${job.title}" em ${job.city}. Protocolo: ${prot}`,
      type: 'referral',
    });

    // Send push notification
    let pushSent = 0;
    try {
      const { data } = await supabase.functions.invoke('send-push', {
        body: {
          user_id: companyUserId,
          title: '📨 Novo encaminhamento!',
          body: `${name} se candidatou para "${job.title}"`,
          url: '/empresa',
          tag: `referral-${job_id}`,
        },
      });
      if (data?.sent > 0) pushSent = data.sent;
    } catch (e) {
      console.error('Push to company failed:', e);
    }

    return new Response(JSON.stringify({ notified: true, pushSent }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('notify-new-referral error:', err);
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
