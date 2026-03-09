import { useState, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface AvatarUploadProps {
  userId: string;
  currentUrl: string | null;
  onUploaded: (url: string) => void;
}

const AvatarUpload = ({ userId, currentUrl, onUploaded }: AvatarUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { alert('Máximo 2MB.'); return; }
    
    setUploading(true);
    const ext = file.name.split('.').pop();
    const path = `${userId}/avatar.${ext}`;
    
    const { error } = await supabase.storage.from('avatars').upload(path, file, { upsert: true });
    if (error) { alert('Erro ao enviar foto.'); setUploading(false); return; }
    
    const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(path);
    const urlWithCache = `${publicUrl}?t=${Date.now()}`;
    
    await supabase.from('profiles').update({ avatar_url: urlWithCache } as any).eq('user_id', userId);
    onUploaded(urlWithCache);
    setUploading(false);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
      <div
        onClick={() => inputRef.current?.click()}
        style={{
          width: 72, height: 72, borderRadius: '50%', overflow: 'hidden',
          background: 'hsl(var(--paper2))', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '2px solid hsl(var(--paper3))', flexShrink: 0,
        }}
      >
        {currentUrl ? (
          <img src={currentUrl} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <span style={{ fontSize: 28, color: 'hsl(var(--ink4))' }}>👤</span>
        )}
      </div>
      <div>
        <button
          className="btn-sm pri"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          style={{ marginBottom: 4 }}
        >
          {uploading ? '⏳ Enviando…' : '📷 Alterar foto'}
        </button>
        <div style={{ fontSize: 11, color: 'hsl(var(--ink4))' }}>JPG ou PNG, até 2MB</div>
      </div>
      <input ref={inputRef} type="file" accept="image/*" onChange={handleUpload} style={{ display: 'none' }} />
    </div>
  );
};

export default AvatarUpload;
