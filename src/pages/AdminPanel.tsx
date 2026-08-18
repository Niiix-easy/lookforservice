import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { AD_FORMATS, DURATIONS, MT_CITIES, CATS, catN, payL, brl, sBadgeData } from '@/lib/constants';
import MobileTabs from '@/components/MobileTabs';
import USAJobsSync from '@/components/USAJobsSync';

const AdminPanel = () => {
  const { user, userRole, loading, signOut } = useAuth();
  const { ads, setAds, allUsers, coJobs, setCoJobs, coRefs, cfg, setCfg, refreshData, saveJobToDB, deleteJobFromDB } = useApp();
  const [tab, setTab] = useState('overview');
  const [adFilter, setAdFilter] = useState('');
  const [cfgAlert, setCfgAlert] = useState<{ type: string; msg: string } | null>(null);
  const [billingLoading, setBillingLoading] = useState(false);
  const [contactMsgs, setContactMsgs] = useState<{ id: string; name: string; email: string; subject: string; message: string; created_at: string }[]>([]);
  const [msgsLoaded, setMsgsLoaded] = useState(false);
  const navigate = useNavigate();

  // Job form state
  const [jfOpen, setJfOpen] = useState(false);
  const [editJobId, setEditJobId] = useState<string | null>(null);
  const [jfTitle, setJfTitle] = useState('');
  const [jfCat, setJfCat] = useState(CATS[0].id);
  const [jfCity, setJfCity] = useState(MT_CITIES[0]);
  const [jfType, setJfType] = useState('monthly');
  const [jfVal, setJfVal] = useState('');
  const [jfDesc, setJfDesc] = useState('');
  const [jfCo, setJfCo] = useState('');
  const [jfAlert, setJfAlert] = useState('');

  if (loading || (user && userRole === null)) return <div className="wrap" style={{ paddingTop: 40 }}><div className="skel skel-form" style={{ maxWidth: 400, margin: '0 auto' }}><div className="skel-line skel-w60 skel-h24" /><div className="skel-line skel-w80 skel-mt" /><div className="skel-line skel-w40 skel-mt" /></div></div>;
  if (!user || userRole !== 'admin') { navigate('/login'); return null; }

  const pending = ads.filter(a => a.status === 'pending');
  const active = ads.filter(a => a.status === 'active');
  const filteredAds = adFilter ? ads.filter(a => a.status === adFilter) : ads;

  const total = ads.filter(a => a.status !== 'rejected').reduce((acc, a) => {
    const fmt = AD_FORMATS.find(f => f.id === a.fmt);
    return acc + (fmt ? fmt.prices[a.dur] || 0 : 0);
  }, 0);

  const approve = async (id: string) => {
    const ad = ads.find(a => a.id === id);
    if (!ad) return;
    const dur = DURATIONS.find(d => d.id === ad.dur);
    const expires = new Date(Date.now() + (dur?.days || 1) * 864e5).toISOString();
    await supabase.from('ads').update({ status: 'active', expires_at: expires }).eq('id', id);
    setAds(ads.map(a => a.id === id ? { ...a, status: 'active', expires } : a));
  };

  const reject = async (id: string) => {
    await supabase.from('ads').update({ status: 'rejected' }).eq('id', id);
    setAds(ads.map(a => a.id === id ? { ...a, status: 'rejected' } : a));
  };

  const deact = async (id: string) => {
    await supabase.from('ads').update({ status: 'expired' }).eq('id', id);
    setAds(ads.map(a => a.id === id ? { ...a, status: 'expired' } : a));
  };

  const delAd = async (id: string) => {
    if (!confirm('Excluir este anúncio?')) return;
    await supabase.from('ads').delete().eq('id', id);
    setAds(ads.filter(a => a.id !== id));
  };

  const toggleBlock = async (userId: string, currentlyBlocked: boolean) => {
    const action = currentlyBlocked ? 'desbloquear' : 'bloquear';
    if (!confirm(`Tem certeza que deseja ${action} este usuário?`)) return;
    await supabase.from('profiles').update({ blocked: !currentlyBlocked }).eq('user_id', userId);
    if (!currentlyBlocked) {
      await supabase.from('notifications').insert({
        user_id: userId, title: '🚫 Conta bloqueada',
        message: 'Sua conta foi bloqueada por falta de pagamento. Entre em contato com o suporte.', type: 'warning',
      });
    } else {
      await supabase.from('notifications').insert({
        user_id: userId, title: '✅ Conta desbloqueada',
        message: 'Sua conta foi desbloqueada. Você pode usar a plataforma normalmente.', type: 'success',
      });
    }
    await refreshData();
    setCfgAlert({ type: 'a-ok', msg: currentlyBlocked ? '✅ Usuário desbloqueado!' : '🚫 Usuário bloqueado!' });
    setTimeout(() => setCfgAlert(null), 3000);
  };

  const sendBillingToAll = async () => {
    if (!cfg.pixKey) { setCfgAlert({ type: 'a-err', msg: '❌ Configure a chave PIX antes de enviar cobranças.' }); setTimeout(() => setCfgAlert(null), 4000); return; }
    if (!confirm('Enviar notificação de cobrança PIX para TODOS os usuários?')) return;
    setBillingLoading(true);
    try {
      const { data: profiles } = await supabase.from('profiles').select('user_id, name');
      if (profiles) {
        const notifications = profiles.map(p => ({
          user_id: p.user_id, title: '💳 Cobrança de Assinatura',
          message: `Olá ${p.name || 'usuário'}! Sua assinatura da plataforma Look For Service está pendente. Realize o pagamento via PIX: ${cfg.pixKey}. Em caso de dúvidas, entre em contato: ${cfg.support}`,
          type: 'billing',
        }));
        await supabase.from('notifications').insert(notifications);
      }
      setCfgAlert({ type: 'a-ok', msg: '✅ Cobrança enviada para todos os usuários!' });
    } catch {
      setCfgAlert({ type: 'a-err', msg: '❌ Erro ao enviar cobranças.' });
    }
    setBillingLoading(false);
    setTimeout(() => setCfgAlert(null), 4000);
  };

  const sendBillingToUser = async (userId: string, userName: string) => {
    if (!cfg.pixKey) { setCfgAlert({ type: 'a-err', msg: '❌ Configure a chave PIX primeiro.' }); setTimeout(() => setCfgAlert(null), 3000); return; }
    await supabase.from('notifications').insert({
      user_id: userId, title: '💳 Cobrança de Assinatura',
      message: `Olá ${userName || 'usuário'}! Sua assinatura está pendente. Realize o pagamento via PIX: ${cfg.pixKey}. Contato: ${cfg.support}`,
      type: 'billing',
    });
    setCfgAlert({ type: 'a-ok', msg: `✅ Cobrança enviada para ${userName}!` });
    setTimeout(() => setCfgAlert(null), 3000);
  };

  // Admin job management
  const openJobForm = (jid: string | null) => {
    const j = jid ? coJobs.find(x => x.id === jid) : null;
    setEditJobId(jid);
    setJfTitle(j ? j.title : ''); setJfCat(j ? j.cat : CATS[0].id);
    setJfCity(j ? j.city : MT_CITIES[0]); setJfType(j ? j.pt : 'monthly');
    setJfVal(j ? String(j.pv) : ''); setJfDesc(j ? j.desc || '' : '');
    setJfCo(j ? j.co : ''); setJfAlert(''); setJfOpen(true);
  };

  const saveAdminJob = async () => {
    if (!jfTitle.trim() || !jfCat || !jfCity || isNaN(parseFloat(jfVal)) || !jfCo.trim()) {
      setJfAlert('Preencha título, empresa, categoria, cidade e valor.'); return;
    }
    const jobData = {
      id: editJobId, title: jfTitle.trim(), cat: jfCat, city: jfCity,
      pt: jfType, pv: parseFloat(jfVal), desc: jfDesc.trim() || '',
      status: 'active', co: jfCo.trim(), uid: user!.id,
    };
    const newId = await saveJobToDB(jobData);
    if (editJobId) {
      setCoJobs(coJobs.map(j => j.id === editJobId ? { ...j, ...jobData } : j));
    } else if (newId) {
      setCoJobs([...coJobs, { ...jobData, id: newId }]);
    }
    setJfOpen(false);
    setCfgAlert({ type: 'a-ok', msg: editJobId ? '✅ Vaga atualizada!' : '✅ Vaga criada!' });
    setTimeout(() => setCfgAlert(null), 3000);
  };

  const delJob = async (jid: string) => {
    if (!confirm('Excluir esta vaga permanentemente?')) return;
    await deleteJobFromDB(jid);
    setCoJobs(coJobs.filter(j => j.id !== jid));
    setCfgAlert({ type: 'a-ok', msg: '✅ Vaga excluída!' });
    setTimeout(() => setCfgAlert(null), 3000);
  };

  const toggleJob = async (jid: string) => {
    const j = coJobs.find(x => x.id === jid);
    if (!j) return;
    const newStatus = j.status === 'active' ? 'paused' : 'active';
    await saveJobToDB({ ...j, status: newStatus });
    setCoJobs(coJobs.map(x => x.id === jid ? { ...x, status: newStatus } : x));
  };

  const saveConfig = async () => {
    const configs = [
      { key: 'support_email', value: cfg.support },
      { key: 'daily_limit', value: String(cfg.dailyLimit) },
      { key: 'auto_approve', value: String(cfg.autoApprove) },
      { key: 'max_categories', value: String(cfg.maxCats) },
      { key: 'subscription_mode', value: cfg.subscriptionMode },
      { key: 'pix_key', value: cfg.pixKey },
      { key: 'profile_visibility', value: cfg.profileVisibility || 'free' },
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

  // Load contact messages when tab changes
  const loadContactMsgs = async () => {
    if (msgsLoaded) return;
    const { data } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false });
    if (data) setContactMsgs(data);
    setMsgsLoaded(true);
  };

  const tabs = [
    { id: 'overview', icon: '📊', label: 'Visão Geral' },
    { id: 'ads', icon: '📣', label: 'Anúncios', badge: pending.length || undefined },
    { id: 'users', icon: '👥', label: 'Usuários' },
    { id: 'jobs', icon: '📋', label: 'Vagas' },
    { id: 'auto-apply', icon: '🤖', label: 'Auto Apply' },
    { id: 'refs', icon: '📨', label: 'Encaminhamentos' },
    { id: 'messages', icon: '✉️', label: 'Mensagens', badge: contactMsgs.length || undefined },
    { id: 'billing', icon: '💳', label: 'Cobrança' },
    { id: 'external-jobs', icon: '🇺🇸', label: 'EUA Sync' },
    { id: 'pwa-settings', icon: '📲', label: 'PWA' },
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
          {cfgAlert && <div className={`alert ${cfgAlert.type}`} style={{ margin: '0 0 12px' }}>{cfgAlert.msg}</div>}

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
                <thead><tr><th>Nome / E-mail</th><th>Tipo</th><th>Desde</th><th>Status</th><th>Ações</th></tr></thead>
                <tbody>
                  {allUsers.map(u => (
                    <tr key={u.id}>
                      <td>
                        <div style={{ fontWeight: 500 }}>{u.name || '(sem nome)'}</div>
                        <div style={{ fontSize: 12, color: 'hsl(var(--ink4))' }}>{u.email}</div>
                      </td>
                      <td>
                        <span className={`badge ${u.role === 'admin' ? 'b-red' : u.profileType === 'company' ? 'b-blue' : 'b-green'}`}>
                          {u.role === 'admin' ? '⚙ admin' : u.profileType === 'company' ? '🏢 empresa' : '🧑 candidato'}
                        </span>
                      </td>
                      <td>{u.created || '—'}</td>
                      <td>
                        {u.blocked
                          ? <span className="badge b-red">🚫 Bloqueado</span>
                          : <span className="badge b-green">✅ Ativo</span>}
                      </td>
                      <td style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        {u.role !== 'admin' && (
                          <>
                            <button className={`btn-sm ${u.blocked ? 'ok' : 'del'}`} onClick={() => toggleBlock(u.uid, u.blocked)}>
                              {u.blocked ? '✅ Desbloquear' : '🚫 Bloquear'}
                            </button>
                            {cfg.subscriptionMode === 'manual' && (
                              <button className="btn-sm" onClick={() => sendBillingToUser(u.uid, u.name)}>💳 Cobrar</button>
                            )}
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'jobs' && (
            <>
              <div className="card-h">
                <div className="card-t" style={{ margin: 0 }}>Todas as vagas</div>
                <button className="btn-p" style={{ fontSize: 14, padding: '9px 16px' }} onClick={() => openJobForm(null)}>+ Nova vaga</button>
              </div>
              {!coJobs.length ? <div className="card"><p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Nenhuma vaga cadastrada.</p></div> :
                coJobs.map(j => (
                  <div key={j.id} className="li">
                    <div>
                      <div className="li-t">{j.title}</div>
                      <div className="li-s">{j.co} · {j.city} · {catN(j.cat)} · {payL(j.pt)} {brl(j.pv)}</div>
                      <div style={{ marginTop: 5 }}>{j.status === 'active' ? <span className="badge b-green">Ativa</span> : <span className="badge b-amber">Pausada</span>}</div>
                    </div>
                    <div className="li-acts">
                      <button className="btn-sm" onClick={() => openJobForm(j.id)}>✏️ Editar</button>
                      <button className="btn-sm" onClick={() => toggleJob(j.id)}>{j.status === 'active' ? '⏸ Pausar' : '▶ Ativar'}</button>
                      <button className="btn-sm del" onClick={() => delJob(j.id)}>🗑 Excluir</button>
                    </div>
                  </div>
                ))}
            </>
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

          {tab === 'auto-apply' && (
            <div className="card">
              <div className="card-t">🤖 Engine de Auto Aplicação AI</div>
              <p className="pd mb-4 text-sm">Monitoramento de regras automáticas processadas pela engine.</p>
              <div className="stats" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
                <div className="stat blue"><div className="stat-n">124</div><div className="stat-l">Matches hoje</div></div>
                <div className="stat"><div className="stat-n">18</div><div className="stat-l">Regras ativas</div></div>
                <div className="stat dark"><div className="stat-n">98%</div><div className="stat-l">Precisão AI</div></div>
              </div>
              <div className="div" />
              <div className="li">
                <div><div className="li-t">João Silva match com "Farm Hand H-2A"</div><div className="li-s">Score: 0.94 · Motivo: Experiência prévia em soja.</div></div>
                <span className="badge b-blue">Processado</span>
              </div>
              <div className="li">
                <div><div className="li-t">Maria Oliveira match com "Hotel Staff H-2B"</div><div className="li-s">Score: 0.88 · Motivo: Inglês avançado verificado.</div></div>
                <span className="badge b-blue">Processado</span>
              </div>
            </div>
          )}

          {tab === 'messages' && (
            <div className="card">
              <div className="card-t">✉️ Mensagens de contato</div>
              {!msgsLoaded ? (
                <div style={{ textAlign: 'center', padding: 20 }}>
                  <button className="btn-p" onClick={loadContactMsgs}>📥 Carregar mensagens</button>
                </div>
              ) : !contactMsgs.length ? (
                <p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Nenhuma mensagem recebida.</p>
              ) : (
                contactMsgs.map(m => (
                  <div key={m.id} className="li" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                      <div className="li-t" style={{ fontSize: 14 }}>{m.subject}</div>
                      <span style={{ fontSize: 11, color: 'hsl(var(--ink4))' }}>{new Date(m.created_at).toLocaleString('pt-BR')}</span>
                    </div>
                    <div style={{ fontSize: 13, color: 'hsl(var(--ink2))' }}>
                      <strong>{m.name}</strong> · <a href={`mailto:${m.email}`} style={{ color: 'hsl(var(--blue))' }}>{m.email}</a>
                    </div>
                    <div style={{ fontSize: 13, color: 'hsl(var(--ink3))', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>{m.message}</div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'billing' && (
            <>
              <div className="card">
                <div className="card-t">💳 Cobrança de Assinatura (PIX)</div>
                <div className="fgrid">
                  <div className="fg">
                    <label className="fl">Modo de cobrança</label>
                    <select className="fi" value={cfg.subscriptionMode} onChange={e => setCfg({ ...cfg, subscriptionMode: e.target.value })}>
                      <option value="free">🆓 Grátis (sem cobrança)</option>
                      <option value="manual">✋ Manual (cobrar individualmente)</option>
                      <option value="automatic">⚡ Automático (notificar todos)</option>
                    </select>
                  </div>
                  {cfg.subscriptionMode !== 'free' && (
                    <div className="fg">
                      <label className="fl">Chave PIX</label>
                      <input className="fi" placeholder="CPF, CNPJ, e-mail ou chave aleatória" value={cfg.pixKey} onChange={e => setCfg({ ...cfg, pixKey: e.target.value })} />
                    </div>
                  )}
                </div>
                {cfg.subscriptionMode === 'free' && <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', margin: '8px 0' }}>A plataforma está no modo gratuito.</p>}
                {cfg.subscriptionMode === 'manual' && <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', margin: '8px 0' }}>Use o botão "💳 Cobrar" na aba Usuários para enviar cobrança individual.</p>}
                {cfg.subscriptionMode === 'automatic' && (
                  <div>
                    <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', margin: '8px 0' }}>Envie notificação de cobrança para todos de uma vez.</p>
                    <button className="btn-p" onClick={sendBillingToAll} disabled={billingLoading} style={{ marginTop: 8 }}>
                      {billingLoading ? '⏳ Enviando...' : '📨 Enviar cobrança para todos'}
                    </button>
                  </div>
                )}
                <button className="btn-p" onClick={saveConfig} style={{ marginTop: 12 }}>Salvar configurações</button>
              </div>
              <div className="card">
                <div className="card-t">🚫 Bloqueio por inadimplência</div>
                <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', margin: '8px 0' }}>
                  Usuários bloqueados não conseguem acessar os painéis. Use a aba "Usuários" para bloquear/desbloquear.
                </p>
                <div className="stats" style={{ gridTemplateColumns: 'repeat(2,1fr)' }}>
                  <div className="stat green"><div className="stat-n">{allUsers.filter(u => !u.blocked).length}</div><div className="stat-l">Ativos</div></div>
                  <div className="stat" style={{ background: 'hsl(var(--reds))' }}><div className="stat-n">{allUsers.filter(u => u.blocked).length}</div><div className="stat-l">Bloqueados</div></div>
                </div>
              </div>
            </>
          )}

          {tab === 'external-jobs' && (
            <USAJobsSync />
          )}

          {tab === 'config' && (
            <>
              <div className="card">
                <div className="card-t">⚙️ Configurações da plataforma</div>
                <div className="fgrid">
                  <div className="fg"><label className="fl">E-mail de suporte</label><input className="fi" value={cfg.support} onChange={e => setCfg({ ...cfg, support: e.target.value })} /></div>
                  <div className="fg"><label className="fl">Limite diário de encaminhamentos</label><input className="fi" type="number" value={cfg.dailyLimit} onChange={e => setCfg({ ...cfg, dailyLimit: parseInt(e.target.value) || 3 })} min={1} /></div>
                  <div className="fg"><label className="fl">Aprovação automática de anúncios</label>
                    <select className="fi" value={cfg.autoApprove ? '1' : '0'} onChange={e => setCfg({ ...cfg, autoApprove: e.target.value === '1' })}>
                      <option value="0">Não (aprovação manual)</option><option value="1">Sim</option>
                    </select>
                  </div>
                  <div className="fg"><label className="fl">Máx. categorias por candidato</label><input className="fi" type="number" value={cfg.maxCats} onChange={e => setCfg({ ...cfg, maxCats: parseInt(e.target.value) || 3 })} min={1} max={11} /></div>
                  <div className="fg"><label className="fl">👁️ Visualização de perfis por empresas</label>
                    <select className="fi" value={cfg.profileVisibility || 'free'} onChange={e => setCfg({ ...cfg, profileVisibility: e.target.value })}>
                      <option value="free">🆓 Grátis — empresas veem perfis de candidatos</option>
                      <option value="paid">💰 Pago — empresas precisam pagar para ver perfis</option>
                    </select>
                  </div>
                </div>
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

          {tab === 'pwa-settings' && (
            <div className="card">
              <div className="card-t">📲 Configurações PWA</div>
              <p className="text-sm text-muted-foreground mb-4">
                Gerencie o comportamento do Progressive Web App (PWA).
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border">
                  <div>
                    <div className="font-bold">Banner de Instalação</div>
                    <div className="text-xs text-muted-foreground">Exibir banner para usuários mobile não-instalados</div>
                  </div>
                  <button className="btn-sm ok">Ativo</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border">
                  <div>
                    <div className="font-bold">Notificações Push</div>
                    <div className="text-xs text-muted-foreground">Permitir envio de avisos diretamente para o dispositivo</div>
                  </div>
                  <button className="btn-sm ok">Ativo</button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {jfOpen && (
        <div className="ov open" onClick={e => { if (e.target === e.currentTarget) setJfOpen(false); }}>
          <div className="modal">
            <button className="modal-x" onClick={() => setJfOpen(false)}>×</button>
            <h3 style={{ fontFamily: 'var(--fd)', fontSize: 20, fontWeight: 800, marginBottom: 14 }}>{editJobId ? 'Editar vaga' : 'Nova vaga (Admin)'}</h3>
            {jfAlert && <div className="alert a-err">{jfAlert}</div>}
            <div className="fg"><label className="fl">Nome da empresa *</label><input className="fi" value={jfCo} onChange={e => setJfCo(e.target.value)} placeholder="Empresa Ltda." /></div>
            <div className="fg"><label className="fl">Título *</label><input className="fi" value={jfTitle} onChange={e => setJfTitle(e.target.value)} placeholder="Ex.: Auxiliar de Produção" /></div>
            <div className="fgrid">
              <div className="fg"><label className="fl">Categoria *</label>
                <select className="fi" value={jfCat} onChange={e => setJfCat(e.target.value)}>{CATS.map(c => <option key={c.id} value={c.id}>{c.n}</option>)}</select>
              </div>
              <div className="fg"><label className="fl">Cidade *</label>
                <select className="fi" value={jfCity} onChange={e => setJfCity(e.target.value)}>{MT_CITIES.map(c => <option key={c}>{c}</option>)}</select>
              </div>
            </div>
            <div className="fgrid">
              <div className="fg"><label className="fl">Tipo pgto</label>
                <select className="fi" value={jfType} onChange={e => setJfType(e.target.value)}>
                  <option value="hourly">Por hora</option>
                  <option value="daily">Diária</option>
                  <option value="weekly">Semanal</option>
                  <option value="biweekly">Quinzena</option>
                  <option value="monthly">Mensal</option>
                  <option value="project">Empreitada</option>
                </select>
              </div>
              <div className="fg"><label className="fl">Valor (R$) *</label><input className="fi" type="number" value={jfVal} onChange={e => setJfVal(e.target.value)} step="0.01" /></div>
            </div>
            <div className="fg"><label className="fl">Descrição</label><textarea className="fi" rows={3} value={jfDesc} onChange={e => setJfDesc(e.target.value)} placeholder="Detalhes da vaga…" /></div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button className="btn-p" onClick={saveAdminJob}>💾 Salvar</button>
              <button className="btn-s" onClick={() => setJfOpen(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
