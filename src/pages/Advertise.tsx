import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { AD_FORMATS, DURATIONS } from '@/lib/constants';

const Advertise = () => {
  const { selFmt, setSelFmt, selDur, setSelDur } = useApp();
  const navigate = useNavigate();

  const fmt = AD_FORMATS.find(f => f.id === selFmt);
  const dur = DURATIONS.find(d => d.id === selDur);

  return (
    <div>
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Programa de Publicidade</div>
          <h1 className="h1" style={{ fontSize: 'clamp(26px,5vw,48px)' }}>Anuncie para quem está<br />contratando em MT</h1>
          <p style={{ fontSize: 16, color: 'hsl(var(--ink3))', maxWidth: 520, margin: '14px auto 0', lineHeight: 1.65 }}>
            <strong>Sem conta necessária.</strong> Cadastre seu anúncio e comece a aparecer em minutos após aprovação.
          </p>
        </div>

        <div className="s-lbl" style={{ textAlign: 'center', marginBottom: 8 }}>Formatos disponíveis</div>
        <h2 className="s-t" style={{ textAlign: 'center', marginBottom: 6 }}>5 formatos de alto impacto</h2>
        <p style={{ textAlign: 'center', color: 'hsl(var(--ink3))', fontSize: 14, marginBottom: 0 }}>Compare e escolha o que melhor se adapta à sua campanha.</p>

        <div className="af-grid">
          {AD_FORMATS.map(f => (
            <div key={f.id} className={`af ${selFmt === f.id ? 'on' : ''}`} onClick={() => setSelFmt(f.id)}>
              <div className="af-ico">{f.ico}</div>
              <div className="af-n">{f.n}</div>
              <div className="af-tag">{f.tag}</div>
              <div className="af-d">{f.d}</div>
              <div className="af-specs">
                {f.specs.map((s, i) => (
                  <div key={i} className="af-row"><span className="af-k">{s.k}</span><span className="af-v">{s.v}</span></div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginTop: 44 }}>
          <div className="card-t">📅 Período de veiculação</div>
          <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', marginBottom: 0 }}>Escolha de 12 horas a 1 mês.</p>
          <div className="dur-grid">
            {DURATIONS.map(d => {
              const price = fmt ? fmt.prices[d.id] : null;
              return (
                <div key={d.id} className={`dur ${selDur === d.id ? 'on' : ''} ${d.promo ? 'promo' : ''}`} onClick={() => setSelDur(d.id)}>
                  {d.badge && <div className="dur-badge">{d.badge}</div>}
                  <div className="dur-lbl">{d.lbl}</div>
                  <div className="dur-price">{price ? `R$${price}` : '—'}</div>
                  <div className="dur-note">{d.note}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 36 }}>
          {fmt && dur ? (
            <div style={{ display: 'flex', background: 'hsl(var(--blues))', borderRadius: 12, padding: '14px 22px', marginBottom: 22, alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
              <div>
                <span style={{ fontWeight: 700, fontSize: 15 }}>{fmt.ico} {fmt.n}</span>
                <span style={{ color: 'hsl(var(--ink3))' }}> · </span>
                <span style={{ fontSize: 14 }}>{dur.lbl}</span>
              </div>
              <div style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 800, color: 'hsl(var(--blue))' }}>R$ {fmt.prices[dur.id]}</div>
              <button className="btn-p" onClick={() => navigate('/criar-anuncio')}>Criar anúncio agora →</button>
            </div>
          ) : (
            <div style={{ color: 'hsl(var(--ink4))', fontSize: 13 }}>👆 Selecione um formato e um período para continuar</div>
          )}
        </div>

        <div className="div" style={{ margin: '52px 0' }} />
        <div className="fgrid3">
          <div className="feat"><div className="feat-ico">🎯</div><div className="feat-t">Público qualificado</div><div className="feat-d">Candidatos em busca ativa e profissionais de RH visitando diariamente a plataforma.</div></div>
          <div className="feat"><div className="feat-ico">⚡</div><div className="feat-t">Aprovação em até 24h</div><div className="feat-d">Anúncios revisados pela equipe. Após aprovação, vai ao ar automaticamente.</div></div>
          <div className="feat"><div className="feat-ico">💰</div><div className="feat-t">Preços flexíveis</div><div className="feat-d">De 12 horas a 1 mês fechado. Pague só pelo que precisa, sem mensalidades.</div></div>
        </div>
      </div>
      <div className="sup-bar">
        <a href="mailto:neersoftwarebr@gmail.com">Dúvidas comerciais: neersoftwarebr@gmail.com</a>
      </div>
    </div>
  );
};

export default Advertise;
