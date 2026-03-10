import { useSoundPreference } from '@/hooks/useSoundPreference';
import { playTapSound } from '@/hooks/useScrollReveal';

/** Compact sound toggle button */
const SoundToggle = () => {
  const { soundEnabled, toggleSound } = useSoundPreference();

  return (
    <button
      onClick={() => { toggleSound(); if (!soundEnabled) playTapSound(); }}
      aria-label={soundEnabled ? 'Desativar sons' : 'Ativar sons'}
      title={soundEnabled ? 'Sons ativados — clique para desativar' : 'Sons desativados — clique para ativar'}
      style={{
        background: 'none',
        border: '1.5px solid rgba(255,255,255,.15)',
        borderRadius: 8,
        padding: '5px 10px',
        cursor: 'pointer',
        fontSize: 13,
        color: 'rgba(255,255,255,.7)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        transition: 'all .15s',
      }}
    >
      {soundEnabled ? '🔊' : '🔇'}
      <span style={{ fontSize: 11 }}>{soundEnabled ? 'Som' : 'Mudo'}</span>
    </button>
  );
};

export default SoundToggle;
