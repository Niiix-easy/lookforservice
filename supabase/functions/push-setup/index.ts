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

    // Check if VAPID keys already exist
    const { data: existing } = await supabase
      .from('platform_config')
      .select('key, value')
      .in('key', ['vapid_public_key', 'vapid_private_key']);

    const keys: Record<string, string> = {};
    existing?.forEach((row: any) => { keys[row.key] = row.value; });

    if (keys.vapid_public_key) {
      return new Response(JSON.stringify({ publicKey: keys.vapid_public_key }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Generate VAPID keys using Web Crypto API (ECDSA P-256)
    const keyPair = await crypto.subtle.generateKey(
      { name: 'ECDSA', namedCurve: 'P-256' },
      true,
      ['sign', 'verify']
    );

    const publicKeyRaw = await crypto.subtle.exportKey('raw', keyPair.publicKey);
    const privateKeyJwk = await crypto.subtle.exportKey('jwk', keyPair.privateKey);

    const publicKeyBase64 = btoa(String.fromCharCode(...new Uint8Array(publicKeyRaw)))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

    // Store both keys in platform_config
    await supabase.from('platform_config').upsert([
      { key: 'vapid_public_key', value: publicKeyBase64 },
      { key: 'vapid_private_key', value: JSON.stringify(privateKeyJwk) },
    ], { onConflict: 'key' });

    return new Response(JSON.stringify({ publicKey: publicKeyBase64 }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('push-setup error:', err);
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
