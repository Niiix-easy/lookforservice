import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { AD_FORMATS, DURATIONS, catN, payL, brl, sBadgeData } from '@/lib/constants';
import MobileTabs from '@/components/MobileTabs';

const AdminPanel = () => {
  const { user, userRole, signOut } = useAuth();
  const { ads, setAds, allUsers, coJobs, coRefs, cfg, setCfg } = useApp();
  const [tab, setTab] = useState('overview');
  const [adFilter, setAdFilter] = useState('');
  const [cfgAlert, setCfgAlert] = useState<{ type: string; msg: string } | null>(null);
  const navigate = useNavigate();

  if (!user || userRole !== 'admin') { navigate('/login'); return null; }

  const pending = ads.filter(a => a.status === 'pending');
  const active = ads.filter(a => a.status === 'active');
  const filteredAds = adFilter ? ads.filter(a => a.status === adFilter) : ads;

  const total = ads.filter(a => a.status !== 'rejected').reduce((acc, a) => {
    const fmt = AD_FORMATS.find(f => f.id === a.fmt);
    return acc + (fmt ? fmt.prices[a.dur] || 0 : 0);
  }, 0);

  const approve = (id: string) => {
    setAds(ads.map(a => {
      if (a.id !== id) return a;
      const dur = DURATIONS.find(d => d.id === a.dur);
      return { ...a, status: 'active', expires: new Date(Date.now() + (dur?.days || 1) * 864e5).toISOString() };
    }));
  };

  const reject = (id: string) => setAds(ads.map(a => a.id === id ? { ...a, status: 'rejected' } : a));
  const deact = (id: string) => setAds(ads.map(a => a.id === id ? { ...a, status: 'expired' } : a));
  const delAd = (id: string) => { if (confirm('Excluir este anúncio?')) setAds(ads.filter(a => a.id !== id)); };

  const saveConfig = async () => {
    // Save all config to platform_config table
    const configs = [
      { key: 'support_email', value: cfg.support },
      { key: 'daily_limit', value: String(cfg.dailyLimit) },
      { key: 'auto_approve', value: String(cfg.autoApprove) },
      { key: 'max_categories', value: String(cfg.maxCats) },
      { key: 'subscription_mode', value: cfg.subscriptionMode },
      { key: 'pix_key', value: cfg.pixKey },
    ];
    for (const c of configs) {
      const { data } = await supabase.from('platform_config').select('id').eq('key', c.key).maybeSingle();
      if (data) {
        await supabase.from('platform_config').update({ value: c.value }).eq('key', c.key);
      } else {
        await supabase.from('platform_config').insert({ key: c.key, value: c.value });
      }
    }
    setCfgAlert({ type: 'a-ok', msg: '✅ Configurações salvas com sucesso!' });
    setTimeout(() => setCfgAlert(null), 4000);
  };

  const AdRow = ({ ad }: { ad: typeof ads[0] }) => {
    const fmt = AD_FORMATS.find(f => f.id === ad.fmt);
    const dur = DURATIONS.find(d => d.id === ad.dur);
    const price = fmt ? fmt.prices[ad.dur] || '—' : '—';
    const sc: Record<string, string> = { pending: 'b-amber', active: 'b-green', rejected: 'b-red', expired: 'b-gray' };
    const sl: Record<string, string> = { pending: '⏳ Pendente', active: '✅ Ativo', rejected: '❌ Rejeitado', expired: '⌛ Expirado' };
    return (
      <div className="adm-row">
        <div className="adm-thumb">{ad.logo ? <img src={ad.logo} alt="logo" /> : (fmt?.ico || '📣')}</div>
        <div className="adm-info">
          <div className="adm-t">{ad.co}</div>
          <div className="adm-m">{fmt?.n || ad.fmt} · {dur?.lbl || ad.dur} · R$ {price}</div>
          <div className="adm-m">"{ad.title}" · <a href={ad.url} target="_blank" rel="noreferrer" style={{ color: 'hsl(var(--blue))' }}>{ad.url}</a></div>
          <div className="adm-m">{ad.email}{ad.expires ? ' · Expira: ' + new Date(ad.expires).toLocaleDateString('pt-BR') : ''}</div>
          <div style={{ marginTop: 5 }}><span className={`badge ${sc[ad.status] || 'b-gray'}`}>{sl[ad.status] || ad.status}</span></div>
        </div>
        <div className="adm-acts">
          {ad.status === 'pending' && <><button className="btn-sm ok" onClick={() => approve(ad.id)}>✓ Aprovar</button><button className="btn-sm del" onClick={() => reject(ad.id)}>✕ Rejeitar</button></>}
          {ad.status === 'active' && <button className="btn-sm" onClick={() => deact(ad.id)}>⏸ Pausar</button>}
          {(ad.status === 'rejected' || ad.status === 'expired') && <button className="btn-sm del" onClick={() => delAd(ad.id)}>🗑 Excluir</button>}
        </div>
      </div>
    );
  };

  const tabs = [
    { id: 'overview', icon: '📊', label: 'Visão Geral' },
    { id: 'ads', icon: '📣', label: 'Anúncios', badge: pending.length || undefined },
    { id: 'users', icon: '👥', label: 'Usuários' },
    { id: 'jobs', icon: '📋', label: 'Vagas' },
    { id: 'refs', icon: '📨', label: 'Encaminhamentos' },
    { id: 'config', icon: '⚙️', label: 'Configurações' },
  ];

  return (
    <div className="wrap">
      <div className="dash">
        <aside className="sidebar">
          <div className="sb-lbl" style={{ color: 'hsl(var(--red))' }}>⚙ Administração</div>
          <div className="sb-nav">
            {tabs.map(t => (
              <button key={t.id} className={`sb-item ${tab === t.id ? 'on-dark on' : ''}`} onClick={() => setTab(t.id)}>
                <span className="sb-icon">{t.icon}</span>{t.label}
                {t.badge ? <span className="badge b-amber" style={{ marginLeft: 'auto' }}>{t.badge}</span> : null}
              </button>
            ))}
            <div className="sb-div" />
            <button className="sb-item" onClick={async () => { await signOut(); navigate('/'); }}><span className="sb-icon">🚪</span>Sair</button>
          </div>
        </aside>
        <main className="main">
          <MobileTabs tabs={tabs.map(t => ({ id: t.id, icon: t.icon, label: t.label, badge: t.badge }))} active={tab} onChange={setTab} />
          {tab === 'overview' && (
            <>
              <div className="stats">
                <div className="stat dark"><div className="stat-n">{allUsers.length}</div><div className="stat-l">Usuários</div></div>
                <div className="stat blue"><div className="stat-n">{coJobs.filter(j => j.status === 'active').length}</div><div className="stat-l">Vagas ativas</div></div>
                <div className="stat green"><div className="stat-n">{coRefs.length}</div><div className="stat-l">Encaminhamentos</div></div>
                <div className="stat"><div className="stat-n">{active.length}</div><div className="stat-l">Anúncios ativos</div></div>
              </div>
              <div className="card">
                <div className="card-t">📣 Anúncios pendentes de aprovação</div>
                {!pending.length ? <p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Nenhum anúncio pendente. ✅</p> :
                  pending.map(a => <AdRow key={a.id} ad={a} />)}
              </div>
              <div className="card">
                <div className="card-t">💰 Resumo financeiro — anúncios</div>
                <div className="stats" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
                  <div className="stat blue"><div className="stat-n">R${total}</div><div className="stat-l">Receita total</div></div>
                  <div className="stat"><div className="stat-n">{active.length}</div><div className="stat-l">Ativos</div></div>
                  <div className="stat dark"><div className="stat-n">{pending.length}</div><div className="stat-l">Pendentes</div></div>
                </div>
              </div>
            </>
          )}
          {tab === 'ads' && (
            <>
              <div className="card-h">
                <div className="card-t" style={{ margin: 0 }}>Gerenciar Anúncios</div>
                <select className="fi" style={{ width: 140, padding: '7px 10px' }} value={adFilter} onChange={e => setAdFilter(e.target.value)}>
                  <option value="">Todos</option><option value="pending">Pendentes</option>
                  <option value="active">Ativos</option><option value="rejected">Rejeitados</option><option value="expired">Expirados</option>
                </select>
              </div>
              {!filteredAds.length ? <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', padding: 8 }}>Nenhum anúncio encontrado.</p> :
                filteredAds.map(a => <AdRow key={a.id} ad={a} />)}
            </>
          )}
          {tab === 'users' && (
            <div className="card">
              <div className="card-t">Todos os usuários</div>
              <table className="tbl">
                <thead><tr><th>Nome</th><th>Tipo</th><th>Desde</th><th>Status</th></tr></thead>
                <tbody>
                  {allUsers.map(u => (
                    <tr key={u.id}>
                      <td>{u.name || u.email}</td>
                      <td><span className={`badge ${u.role === 'admin' ? 'b-red' : u.role === 'company' ? 'b-blue' : 'b-green'}`}>{u.role}</span></td>
                      <td>{u.created || '—'}</td>
                      <td><span className="badge b-green">Ativo</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {tab === 'jobs' && (
            <div className="card">
              <div className="card-t">Todas as vagas</div>
              {coJobs.map(j => (
                <div key={j.id} className="li">
                  <div><div className="li-t">{j.title}</div><div className="li-s">{j.city} · {catN(j.cat)} · {payL(j.pt)} {brl(j.pv)}</div></div>
                  {j.status === 'active' ? <span className="badge b-green">Ativa</span> : <span className="badge b-amber">Pausada</span>}
                </div>
              ))}
            </div>
          )}
          {tab === 'refs' && (
            <div className="card">
              <div className="card-t">Todos os encaminhamentos</div>
              {!coRefs.length ? <p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Nenhum encaminhamento.</p> :
                coRefs.map(r => {
                  const [bc, bl] = sBadgeData(r.status);
                  return (
                    <div key={r.id} className="li">
                      <div><div className="li-t">{r.prot}</div><div className="li-s">RH: {r.rh} · {new Date(r.at).toLocaleString('pt-BR')}</div></div>
                      <span className={`badge ${bc}`}>{bl}</span>
                    </div>
                  );
                })}
            </div>
          )}
          {tab === 'config' && (
            <>
              <div className="card">
                <div className="card-t">⚙️ Configurações da plataforma</div>
                {cfgAlert && <div className={`alert ${cfgAlert.type}`}>{cfgAlert.msg}</div>}
                <div className="fgrid">
                  <div className="fg"><label className="fl">E-mail de suporte</label><input className="fi" value={cfg.support} onChange={e => setCfg({ ...cfg, support: e.target.value })} /></div>
                  <div className="fg"><label className="fl">Limite diário de encaminhamentos</label><input className="fi" type="number" value={cfg.dailyLimit} onChange={e => setCfg({ ...cfg, dailyLimit: parseInt(e.target.value) || 3 })} min={1} /></div>
                  <div className="fg"><label className="fl">Aprovação automática de anúncios</label>
                    <select className="fi" value={cfg.autoApprove ? '1' : '0'} onChange={e => setCfg({ ...cfg, autoApprove: e.target.value === '1' })}>
                      <option value="0">Não (aprovação manual)</option><option value="1">Sim</option>
                    </select>
                  </div>
                  <div className="fg"><label className="fl">Máx. categorias por candidato</label><input className="fi" type="number" value={cfg.maxCats} onChange={e => setCfg({ ...cfg, maxCats: parseInt(e.target.value) || 3 })} min={1} max={11} /></div>
                </div>
                <button className="btn-p" onClick={saveConfig}>Salvar configurações</button>
              </div>
              <div className="card">
                <div className="card-t">💳 Cobrança de Assinatura (PIX)</div>
                <div className="fgrid">
                  <div className="fg">
                    <label className="fl">Modo de cobrança</label>
                    <select className="fi" value={cfg.subscriptionMode} onChange={e => setCfg({ ...cfg, subscriptionMode: e.target.value })}>
                      <option value="free">🆓 Grátis (sem cobrança)</option>
                      <option value="manual">✋ Manual (cobrar individualmente)</option>
                      <option value="automatic">⚡ Automático (enviar cobrança por e-mail a todos)</option>
                    </select>
                  </div>
                  {cfg.subscriptionMode !== 'free' && (
                    <div className="fg">
                      <label className="fl">Chave PIX</label>
                      <input className="fi" placeholder="CPF, CNPJ, e-mail ou chave aleatória" value={cfg.pixKey} onChange={e => setCfg({ ...cfg, pixKey: e.target.value })} />
                    </div>
                  )}
                </div>
                {cfg.subscriptionMode === 'free' && (
                  <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', margin: '8px 0' }}>A plataforma está funcionando no modo gratuito. Nenhuma cobrança será feita.</p>
                )}
                {cfg.subscriptionMode === 'manual' && (
                  <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', margin: '8px 0' }}>No modo manual, você envia a cobrança PIX individualmente para cada usuário pela aba de Usuários.</p>
                )}
                {cfg.subscriptionMode === 'automatic' && (
                  <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', margin: '8px 0' }}>No modo automático, todos os usuários receberão um e-mail com a cobrança PIX automaticamente.</p>
                )}
                <button className="btn-p" onClick={saveConfig}>Salvar configurações</button>
              </div>
              <div className="card">
                <div className="card-t">📊 Tabela de preços de anúncios</div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="tbl" style={{ fontSize: 11, minWidth: 700 }}>
                    <thead>
                      <tr>
                        <th>Formato</th>
                        {DURATIONS.map(d => <th key={d.id}>{d.lbl}<br /><span style={{ fontWeight: 400, color: 'hsl(var(--ink4))' }}>{d.note}</span></th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {AD_FORMATS.map(f => (
                        <tr key={f.id}>
                          <td style={{ fontWeight: 600 }}>{f.ico} {f.n}</td>
                          {DURATIONS.map(d => <td key={d.id} style={{ fontWeight: 700, color: 'hsl(var(--blue))' }}>R${f.prices[d.id]}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminPanel;
