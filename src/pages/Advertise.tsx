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
        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Programa de Publicidade</div>
          <h1 className="h1" style={{ fontSize: 'clamp(26px,5vw,48px)' }}>Anuncie para quem está<br />contratando em MT</h1>
          <p style={{ fontSize: 16, color: 'hsl(var(--ink3))', maxWidth: 560, margin: '14px auto 0', lineHeight: 1.65 }}>
            <strong>Sem conta necessária.</strong> Qualquer empresa pode cadastrar seu anúncio diretamente.
            Basta escolher o formato, subir sua logo e URL — o anúncio vai ao ar após aprovação.
          </p>
        </div>

        {/* Formatos */}
        <div className="s-lbl" style={{ textAlign: 'center', marginBottom: 8 }}>Formatos disponíveis</div>
        <h2 className="s-t" style={{ textAlign: 'center', marginBottom: 6 }}>4 formatos de alto impacto</h2>
        <p style={{ textAlign: 'center', color: 'hsl(var(--ink3))', fontSize: 14, marginBottom: 0 }}>
          Compare CPM, CTR e viewability para escolher a melhor estratégia para sua campanha.
        </p>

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
              {/* Mini price table */}
              <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid hsl(var(--paper2))' }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'hsl(var(--ink4))', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1 }}>Valores</div>
                {DURATIONS.map(d => (
                  <div key={d.id} className="af-row">
                    <span className="af-k">{d.lbl}</span>
                    <span className="af-v" style={{ color: d.promo ? 'hsl(var(--green))' : undefined }}>
                      R$ {f.prices[d.id]}
                      {d.promo && ' 🔥'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Duração */}
        <div className="card" style={{ marginTop: 44 }}>
          <div className="card-t">📅 Período de veiculação</div>
          <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', marginBottom: 4 }}>
            Escolha de 1 semana a 1 mês fechado. O mês fechado tem o melhor custo-benefício.
          </p>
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

        {/* Summary bar */}
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          {fmt && dur ? (
            <div style={{ display: 'flex', background: 'hsl(var(--blues))', borderRadius: 12, padding: '14px 22px', marginBottom: 22, alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
              <div>
                <span style={{ fontWeight: 700, fontSize: 15 }}>{fmt.ico} {fmt.n}</span>
                <span style={{ color: 'hsl(var(--ink3))' }}> · </span>
                <span style={{ fontSize: 14 }}>{dur.lbl} ({dur.note})</span>
              </div>
              <div style={{ fontFamily: 'var(--fd)', fontSize: 22, fontWeight: 800, color: 'hsl(var(--blue))' }}>R$ {fmt.prices[dur.id]}</div>
              <button className="btn-p" onClick={() => navigate('/criar-anuncio')}>Criar anúncio agora →</button>
            </div>
          ) : (
            <div style={{ color: 'hsl(var(--ink4))', fontSize: 13 }}>👆 Selecione um formato e um período acima para continuar</div>
          )}
        </div>

        {/* Comparativo geral */}
        <div className="card" style={{ marginTop: 32 }}>
          <div className="card-t">📊 Comparativo de preços por formato</div>
          <div style={{ overflowX: 'auto' }}>
            <table className="tbl" style={{ fontSize: 12, minWidth: 500 }}>
              <thead>
                <tr>
                  <th>Formato</th>
                  {DURATIONS.map(d => <th key={d.id}>{d.lbl}</th>)}
                </tr>
              </thead>
              <tbody>
                {AD_FORMATS.map(f => (
                  <tr key={f.id}>
                    <td style={{ fontWeight: 600 }}>{f.ico} {f.n}</td>
                    {DURATIONS.map(d => (
                      <td key={d.id} style={{ fontWeight: 700, color: d.promo ? 'hsl(var(--green))' : 'hsl(var(--blue))' }}>
                        R$ {f.prices[d.id]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="div" style={{ margin: '52px 0' }} />

        {/* Features */}
        <div className="fgrid3">
          <div className="feat"><div className="feat-ico">🎯</div><div className="feat-t">Público qualificado</div><div className="feat-d">Candidatos em busca ativa e profissionais de RH visitando diariamente a plataforma.</div></div>
          <div className="feat"><div className="feat-ico">⚡</div><div className="feat-t">Aprovação em até 24h</div><div className="feat-d">Anúncios revisados pela equipe. Após aprovação, vai ao ar automaticamente.</div></div>
          <div className="feat"><div className="feat-ico">💰</div><div className="feat-t">Sem conta necessária</div><div className="feat-d">Qualquer empresa pode anunciar. Basta preencher o formulário com URL e logo.</div></div>
        </div>

        {/* How it works */}
        <div style={{ marginTop: 44, textAlign: 'center' }}>
          <div className="s-lbl">Como funciona</div>
          <h2 className="s-t">3 passos simples</h2>
          <div className="fgrid3" style={{ marginTop: 24 }}>
            <div className="feat">
              <div className="feat-ico">1️⃣</div>
              <div className="feat-t">Escolha formato e período</div>
              <div className="feat-d">Selecione entre Banner, Vídeo VAST, In-Page Push ou Popunder e o período desejado.</div>
            </div>
            <div className="feat">
              <div className="feat-ico">2️⃣</div>
              <div className="feat-t">Envie seu criativo</div>
              <div className="feat-d">Faça upload da sua logo/banner, informe URL do site e dados de contato.</div>
            </div>
            <div className="feat">
              <div className="feat-ico">3️⃣</div>
              <div className="feat-t">Aprovação e ativação</div>
              <div className="feat-d">Após aprovação pela equipe, seu anúncio entra no ar automaticamente pelo período contratado.</div>
            </div>
          </div>
        </div>
      </div>

      <div className="sup-bar">
        <span>Dúvidas comerciais:</span>
        <a href="mailto:neersoftwarebr@gmail.com">neersoftwarebr@gmail.com</a>
        <span>|</span>
        <a href="https://wa.me/5566999999999" target="_blank" rel="noreferrer">WhatsApp Comercial</a>
      </div>
    </div>
  );
};

export default Advertise;
