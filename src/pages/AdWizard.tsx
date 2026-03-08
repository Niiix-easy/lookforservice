import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { AD_FORMATS, DURATIONS } from '@/lib/constants';

const AdWizard = () => {
  const { selFmt, selDur, ads, setAds, cfg, wData, setWData, wLogo, setWLogo } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [co, setCo] = useState('');
  const [em, setEm] = useState('');
  const [wa, setWa] = useState('');
  const [url, setUrl] = useState('');
  const [adTitle, setAdTitle] = useState('');
  const [adDesc, setAdDesc] = useState('');
  const [adCta, setAdCta] = useState('');
  const [vastUrl, setVastUrl] = useState('');
  const [alert1, setAlert1] = useState('');
  const [alert2, setAlert2] = useState('');
  const [done, setDone] = useState(false);

  const fmt = AD_FORMATS.find(f => f.id === selFmt);
  const dur = DURATIONS.find(d => d.id === selDur);

  if (!fmt || !dur) { navigate('/anunciar'); return null; }

  const price = fmt.prices[dur.id];

  const handleUp = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setWLogo(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const goStep2 = () => {
    if (!co.trim() || !em.trim() || !url.trim()) { setAlert1('Preencha empresa, e-mail e URL do site.'); return; }
    if (!em.includes('@')) { setAlert1('E-mail inválido.'); return; }
    if (!url.startsWith('http')) { setAlert1('URL deve começar com http:// ou https://'); return; }
    setWData({ co: co.trim(), em: em.trim(), wa: wa.replace(/\D/g, ''), url: url.trim() });
    setAlert1('');
    setStep(2);
  };

  const goStep3 = () => {
    if (fmt.ctype === 'image' && !wLogo) { setAlert2('Faça upload do banner.'); return; }
    if (fmt.ctype === 'video' && !wLogo && !vastUrl.trim()) { setAlert2('Envie o vídeo MP4 ou informe a URL VAST.'); return; }
    if (fmt.ctype === 'push' || fmt.ctype === 'popunder') {
      if (!adTitle.trim()) { setAlert2('Preencha o título do anúncio.'); return; }
      if (!adDesc.trim()) { setAlert2('Preencha a descrição do anúncio.'); return; }
    }
    setAlert2('');
    setStep(3);
  };

  const submit = () => {
    const ad = {
      id: 'ad_' + Date.now(), fmt: selFmt!, co: wData.co || co, email: wData.em || em,
      wa: wData.wa || wa || null, url: wData.url || url, logo: wLogo,
      title: adTitle || wData.co || co, desc: adDesc || '',
      cta: adCta || 'Saiba mais', status: cfg.autoApprove ? 'active' : 'pending',
      dur: selDur!, created: new Date().toISOString(),
      expires: cfg.autoApprove ? new Date(Date.now() + dur.days * 864e5).toISOString() : null,
      vastUrl: vastUrl || null,
    };
    setAds([...ads, ad]);
    setDone(true);
  };

  const stepClass = (n: number) => step > n ? 'done' : step === n ? 'act' : '';

  if (done) {
    return (
      <div className="wrap" style={{ padding: '36px 20px 60px' }}>
        <div className="wiz">
          <div className="sc">
            <div className="sc-ico">🎉</div>
            <div className="sc-t">Anúncio enviado com sucesso!</div>
            <div className="sc-d">
              Seu anúncio foi recebido e está aguardando aprovação. Você receberá confirmação por e-mail em breve.<br /><br />
              Dúvidas? <a href="mailto:neersoftwarebr@gmail.com" style={{ color: 'hsl(var(--blue))' }}>neersoftwarebr@gmail.com</a>
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn-p" onClick={() => navigate('/')}>Voltar ao início</button>
              <button className="btn-s" onClick={() => navigate('/anunciar')}>Ver formatos</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap" style={{ padding: '36px 20px 60px' }}>
      <div className="wiz">
        <button className="btn-sm" onClick={() => navigate('/anunciar')} style={{ marginBottom: 22 }}>← Voltar</button>
        <h2 className="s-t" style={{ marginBottom: 4 }}>Criar anúncio</h2>
        <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', marginBottom: 28 }}>Preencha os dados. O anúncio passará por aprovação antes de ir ao ar.</p>

        <div className="wiz-bar">
          {[1, 2, 3].map(n => (
            <div key={n} className={`wiz-step ${stepClass(n)}`}>
              <div className="wiz-num">{n}</div>
              <div className="wiz-lbl">{['Dados', 'Criativo', 'Revisão'][n - 1]}</div>
            </div>
          ))}
        </div>

        {step === 1 && (
          <div>
            <div className="card">
              <div className="card-t">Informações do anunciante</div>
              {alert1 && <div className="alert a-err">{alert1}</div>}
              <div className="fgrid">
                <div className="fg"><label className="fl">Empresa / marca *</label><input className="fi" value={co} onChange={e => setCo(e.target.value)} placeholder="Loja Roupas MT" /></div>
                <div className="fg"><label className="fl">E-mail de contato *</label><input className="fi" type="email" value={em} onChange={e => setEm(e.target.value)} placeholder="contato@empresa.com" /></div>
                <div className="fg"><label className="fl">WhatsApp (opcional)</label><input className="fi" value={wa} onChange={e => setWa(e.target.value)} placeholder="66999999999" /></div>
                <div className="fg"><label className="fl">URL do site *</label><input className="fi" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://seusite.com.br" /></div>
              </div>
              <div className="div" />
              <div className="card-t" style={{ fontSize: 14, marginBottom: 10 }}>Resumo da campanha</div>
              <div style={{ background: 'hsl(var(--paper))', borderRadius: 10, padding: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div><div style={{ fontSize: 11, color: 'hsl(var(--ink3))' }}>Formato</div><div style={{ fontWeight: 700, marginTop: 3 }}>{fmt.ico} {fmt.n}</div></div>
                <div><div style={{ fontSize: 11, color: 'hsl(var(--ink3))' }}>Período</div><div style={{ fontWeight: 700, marginTop: 3 }}>{dur.lbl} ({dur.note})</div></div>
                <div><div style={{ fontSize: 11, color: 'hsl(var(--ink3))' }}>Início</div><div style={{ fontWeight: 700, marginTop: 3 }}>Após aprovação</div></div>
                <div><div style={{ fontSize: 11, color: 'hsl(var(--ink3))' }}>Investimento</div><div style={{ fontFamily: 'var(--fd)', fontSize: 20, fontWeight: 800, color: 'hsl(var(--blue))', marginTop: 3 }}>R$ {price}</div></div>
              </div>
            </div>
            <button className="btn-p" onClick={goStep2}>Próximo: criativo →</button>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="card">
              <div className="card-t">Criativo — {fmt.n}</div>
              {alert2 && <div className="alert a-err">{alert2}</div>}

              {(fmt.ctype === 'image' || fmt.ctype === 'video') && (
                <>
                  <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', marginBottom: 14 }}>
                    {fmt.ctype === 'image' ? `Upload do banner ${fmt.specs[0].v}` : 'Envie o vídeo MP4 ou informe a URL VAST'}
                  </p>
                  <div className="upz">
                    <input type="file" accept={fmt.ctype === 'image' ? 'image/*' : 'video/mp4,video/*'} onChange={handleUp} />
                    <div className="upz-i">{fmt.ctype === 'image' ? '🖼️' : '🎬'}</div>
                    <div className="upz-t">Arraste ou clique para upload</div>
                    <div className="upz-s">{fmt.specs[0].v}</div>
                  </div>
                  {wLogo && <div style={{ marginTop: 10 }}><img src={wLogo} style={{ maxWidth: '100%', maxHeight: 150, borderRadius: 8, objectFit: 'contain', background: 'hsl(var(--paper))', padding: 3 }} alt="preview" /></div>}
                  {fmt.ctype === 'video' && (
                    <div className="fg" style={{ marginTop: 14 }}>
                      <label className="fl">Ou informe URL VAST / VPAID</label>
                      <input className="fi" value={vastUrl} onChange={e => setVastUrl(e.target.value)} placeholder="https://cdn.adserver.com/vast.xml" />
                    </div>
                  )}
                </>
              )}

              {(fmt.ctype === 'push' || fmt.ctype === 'popunder') && (
                <>
                  <div className="upz" style={{ marginBottom: 16 }}>
                    <input type="file" accept="image/*" onChange={handleUp} />
                    <div className="upz-i">{fmt.ctype === 'push' ? '🔔' : '🏪'}</div>
                    <div className="upz-t">{fmt.ctype === 'push' ? 'Ícone 96×96px (opcional)' : 'Logo da empresa (200×200px)'}</div>
                    <div className="upz-s">PNG · Max 50-100KB</div>
                  </div>
                  {wLogo && <div style={{ marginBottom: 14 }}><img src={wLogo} style={{ maxHeight: 70, borderRadius: 7, objectFit: 'contain', background: 'hsl(var(--paper))', padding: 3 }} alt="preview" /></div>}
                  <div className="fg"><label className="fl">Título *</label><input className="fi" value={adTitle} onChange={e => setAdTitle(e.target.value)} maxLength={fmt.ctype === 'push' ? 30 : 60} placeholder="Vagas em Sinop — Inscreva-se" /></div>
                  <div className="fg"><label className="fl">Descrição *</label><textarea className="fi" value={adDesc} onChange={e => setAdDesc(e.target.value)} maxLength={fmt.ctype === 'push' ? 80 : 120} rows={2} placeholder="Oportunidades com benefícios." /></div>
                  <div className="fg"><label className="fl">CTA (botão)</label><input className="fi" value={adCta} onChange={e => setAdCta(e.target.value)} placeholder="Saiba mais" maxLength={25} /></div>
                  {fmt.ctype === 'push' && (
                    <>
                      <div className="fl" style={{ marginTop: 12 }}>Pré-visualização:</div>
                      <div className="push-prev">
                        <div className="ip-ico" style={{ width: 40, height: 40, fontSize: 18 }}>
                          {wLogo ? <img src={wLogo} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 11 }} alt="" /> : '🔔'}
                        </div>
                        <div className="ip-body">
                          <div className="ip-t">{adTitle || 'Título do anúncio'}</div>
                          <div className="ip-d">{adDesc || 'Descrição aqui'}</div>
                          <span className="ip-cta">{adCta || 'Saiba mais'} →</span>
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn-sm" onClick={() => setStep(1)}>← Voltar</button>
              <button className="btn-p" onClick={goStep3}>Próximo: revisão →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="card">
              <div className="card-t">Revise seu anúncio</div>
              <div className="fgrid" style={{ marginBottom: 16 }}>
                <div><div style={{ fontSize: 11, color: 'hsl(var(--ink3))' }}>Empresa</div><div style={{ fontWeight: 700, marginTop: 3 }}>{wData.co || co}</div></div>
                <div><div style={{ fontSize: 11, color: 'hsl(var(--ink3))' }}>E-mail</div><div style={{ fontWeight: 700, marginTop: 3 }}>{wData.em || em}</div></div>
                <div><div style={{ fontSize: 11, color: 'hsl(var(--ink3))' }}>Site</div><div style={{ fontWeight: 700, marginTop: 3, fontSize: 12 }}>{wData.url || url}</div></div>
              </div>
              <div className="div" />
              <div className="fgrid" style={{ marginBottom: 14 }}>
                <div><div style={{ fontSize: 11, color: 'hsl(var(--ink3))' }}>Formato</div><div style={{ fontWeight: 700, marginTop: 3 }}>{fmt.ico} {fmt.n}</div></div>
                <div><div style={{ fontSize: 11, color: 'hsl(var(--ink3))' }}>Período</div><div style={{ fontWeight: 700, marginTop: 3 }}>{dur.lbl} ({dur.note})</div></div>
                {adTitle && <div><div style={{ fontSize: 11, color: 'hsl(var(--ink3))' }}>Título</div><div style={{ fontWeight: 700, marginTop: 3 }}>{adTitle}</div></div>}
              </div>
              {wLogo && <div style={{ marginBottom: 14 }}><div style={{ fontSize: 11, color: 'hsl(var(--ink3))' }}>Criativo</div><img src={wLogo} style={{ maxHeight: 70, borderRadius: 7, marginTop: 6, objectFit: 'contain', background: 'hsl(var(--paper))', padding: 3 }} alt="" /></div>}
              <div className="ord">
                <div className="ord-t">Resumo do pedido</div>
                <div className="ord-row"><span className="ord-k">Formato</span><span className="ord-v">{fmt.n}</span></div>
                <div className="ord-row"><span className="ord-k">Duração</span><span className="ord-v">{dur.lbl} ({dur.note})</span></div>
                <div className="ord-row"><span className="ord-k">Contato</span><span className="ord-v">{wData.em || em}</span></div>
                <div className="ord-row"><span className="ord-k">Investimento total</span><span className="ord-v" style={{ fontSize: 18, color: '#4ade80' }}>R$ {price}</span></div>
              </div>
            </div>
            <div className="card" style={{ background: 'hsl(var(--ink))' }}>
              <div style={{ fontFamily: 'var(--fd)', fontWeight: 800, fontSize: 15, color: '#fff', marginBottom: 12 }}>💳 Pagamento</div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,.6)', marginBottom: 14 }}>Após enviar, você receberá as instruções de pagamento por e-mail. O anúncio entra em análise e vai ao ar em até 24h após confirmação do pagamento.</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,.6)', marginBottom: 14 }}>Dúvidas: <a href="mailto:neersoftwarebr@gmail.com" style={{ color: '#fff' }}>neersoftwarebr@gmail.com</a></p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button className="btn-sm" onClick={() => setStep(2)} style={{ background: 'rgba(255,255,255,.1)', borderColor: 'rgba(255,255,255,.2)', color: '#fff' }}>← Voltar</button>
                <button className="btn-p" onClick={submit}>✓ Enviar anúncio</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdWizard;
