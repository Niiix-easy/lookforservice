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

    const { job_id } = await req.json();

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

    // Find candidates interested in this category/city
    const { data: interests } = await supabase
      .from('candidate_interests')
      .select('user_id')
      .eq('category', job.category)
      .eq('city', job.city)
      .eq('status', 'active');

    // Also find candidates with matching profile categories
    const { data: profiles } = await supabase
      .from('profiles')
      .select('user_id, categories, city')
      .eq('profile_type', 'candidate')
      .eq('blocked', false);

    // Collect unique user IDs that match
    const targetUsers = new Set<string>();

    interests?.forEach((i: any) => targetUsers.add(i.user_id));

    profiles?.forEach((p: any) => {
      if (p.categories?.includes(job.category) && p.city === job.city) {
        targetUsers.add(p.user_id);
      }
    });

    if (targetUsers.size === 0) {
      return new Response(JSON.stringify({ notified: 0, reason: 'no matching candidates' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Check notification preferences — filter out users who disabled new_jobs
    const { data: prefs } = await supabase
      .from('notification_preferences')
      .select('user_id')
      .in('user_id', Array.from(targetUsers))
      .eq('new_jobs', false);

    const disabledUsers = new Set(prefs?.map((p: any) => p.user_id) || []);
    const filteredUsers = Array.from(targetUsers).filter(u => !disabledUsers.has(u));

    if (filteredUsers.length === 0) {
      return new Response(JSON.stringify({ notified: 0, reason: 'all opted out' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Create in-app notifications + send push for each user
    const notifications = Array.from(targetUsers).map((userId) => ({
      user_id: userId,
      title: '🆕 Nova vaga na sua área!',
      message: `${job.title} em ${job.city} — ${job.category}`,
      type: 'job',
    }));

    await supabase.from('notifications').insert(notifications);

    // Send push notifications via send-push function
    let pushSent = 0;
    for (const userId of targetUsers) {
      try {
        const { data } = await supabase.functions.invoke('send-push', {
          body: {
            user_id: userId,
            title: '🆕 Nova vaga na sua área!',
            body: `${job.title} em ${job.city}`,
            url: '/vagas',
            tag: `job-${job_id}`,
          },
        });
        if (data?.sent > 0) pushSent += data.sent;
      } catch (e) {
        console.error('Push to user failed:', e);
      }
    }

    return new Response(JSON.stringify({
      notified: targetUsers.size,
      pushSent,
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('notify-new-job error:', err);
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
