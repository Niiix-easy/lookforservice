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

    const { job_id, changes } = await req.json();

    if (!job_id) {
      return new Response(JSON.stringify({ error: 'job_id required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get job details
    const { data: job } = await supabase
      .from('jobs')
      .select('*')
      .eq('id', job_id)
      .single();

    if (!job) {
      return new Response(JSON.stringify({ error: 'Job not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Find candidates who referred to this job
    const { data: referrals } = await supabase
      .from('referrals')
      .select('candidate_id')
      .eq('job_id', job_id);

    // Also find candidates interested in this category/city
    const { data: interests } = await supabase
      .from('candidate_interests')
      .select('user_id')
      .eq('category', job.category)
      .eq('city', job.city)
      .eq('status', 'active');

    const targetUsers = new Set<string>();
    referrals?.forEach((r: any) => targetUsers.add(r.candidate_id));
    interests?.forEach((i: any) => targetUsers.add(i.user_id));

    // Exclude job owner
    targetUsers.delete(job.user_id);

    if (targetUsers.size === 0) {
      return new Response(JSON.stringify({ notified: 0, reason: 'no matching candidates' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Check notification preferences — only notify users with job_updates enabled
    const { data: prefs } = await supabase
      .from('notification_preferences')
      .select('user_id')
      .in('user_id', Array.from(targetUsers))
      .eq('job_updates', false);

    const disabledUsers = new Set(prefs?.map((p: any) => p.user_id) || []);
    const filteredUsers = Array.from(targetUsers).filter(u => !disabledUsers.has(u));

    if (filteredUsers.length === 0) {
      return new Response(JSON.stringify({ notified: 0, reason: 'all opted out' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const changeDesc = changes || 'informações atualizadas';

    // Create in-app notifications
    const notifications = filteredUsers.map((userId) => ({
      user_id: userId,
      title: '📝 Vaga atualizada',
      message: `"${job.title}" em ${job.city} foi atualizada: ${changeDesc}`,
      type: 'job_update',
    }));

    await supabase.from('notifications').insert(notifications);

    // Send push
    let pushSent = 0;
    for (const userId of filteredUsers) {
      try {
        const { data } = await supabase.functions.invoke('send-push', {
          body: {
            user_id: userId,
            title: '📝 Vaga atualizada',
            body: `"${job.title}" em ${job.city} — ${changeDesc}`,
            url: '/vagas',
            tag: `job-update-${job_id}`,
          },
        });
        if (data?.sent > 0) pushSent += data.sent;
      } catch (e) {
        console.error('Push failed:', e);
      }
    }

    return new Response(JSON.stringify({ notified: filteredUsers.length, pushSent }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('notify-job-update error:', err);
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
