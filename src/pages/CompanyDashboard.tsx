import { useState } from 'react';
import { useUnreadNotifications } from '@/hooks/useUnreadNotifications';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { supabase } from '@/integrations/supabase/client';
import { MT_CITIES, CATS, catN, payL, brl, sBadgeData } from '@/lib/constants';
import SidebarAd from '@/components/SidebarAd';
import MobileTabs from '@/components/MobileTabs';
import AvatarUpload from '@/components/AvatarUpload';
import PullToRefresh from '@/components/PullToRefresh';
import { SkeletonGrid } from '@/components/SkeletonCard';
import NotificationSettings from '@/components/NotificationSettings';

const CompanyDashboard = () => {
  const { user, profile, signOut } = useAuth();
  const {
    coProfile, setCoProfile, coContacts, setCoContacts,
    coJobs, setCoJobs, coRefs, setCoRefs, coAudit, setCoAudit,
    saveProfileToDB, saveJobToDB, deleteJobFromDB,
    candidateInterests, cfg, refreshData, dataLoading,
  } = useApp();
  const [tab, setTab] = useState('dash');
  const [alert, setAlert] = useState<{ type: string; msg: string } | null>(null);
  const [jfOpen, setJfOpen] = useState(false);
  const [editJobId, setEditJobId] = useState<string | null>(null);
  const navigate = useNavigate();
  const [jfTitle, setJfTitle] = useState('');
  const [jfCat, setJfCat] = useState(CATS[0].id);
  const [jfCity, setJfCity] = useState(MT_CITIES[0]);
  const [jfType, setJfType] = useState('monthly');
  const [jfVal, setJfVal] = useState('');
  const [jfDesc, setJfDesc] = useState('');
  const [jfAlert, setJfAlert] = useState('');
  const [coName, setCoName] = useState(coProfile?.name || '');
  const [coWa, setCoWa] = useState(coProfile?.wa || '');
  const [coCity, setCoCity] = useState(coProfile?.city || MT_CITIES[0]);
  const [pName, setPName] = useState(coContacts.p?.name || '');
  const [pWa, setPWa] = useState(coContacts.p?.wa || '');
  const [sName, setSName] = useState(coContacts.s?.name || '');
  const [sWa, setSWa] = useState(coContacts.s?.wa || '');
  const [coAlert, setCoAlert] = useState<{ type: string; msg: string } | null>(null);
  const [avatarUrl, setAvatarUrl] = useState((profile as any)?.avatar_url || '');
  const unreadCount = useUnreadNotifications(user?.id);

  if (!user) { navigate('/login'); return null; }
  if (profile?.blocked) {
    return (
      <div className="wrap" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🚫</div>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, marginBottom: 8 }}>Conta Bloqueada</h2>
        <p style={{ color: 'hsl(var(--ink3))', maxWidth: 400, margin: '0 auto' }}>
          Sua conta foi bloqueada por falta de pagamento. Entre em contato com o suporte para regularizar sua situação.
        </p>
        <button className="btn-p" style={{ marginTop: 20 }} onClick={async () => { await signOut(); navigate('/'); }}>Sair</button>
      </div>
    );
  }

  const activeJobs = coJobs.filter(j => j.status === 'active').length;
  const pausedJobs = coJobs.filter(j => j.status === 'paused').length;
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Cuiaba' });
  const todayRefs = coRefs.filter(r => new Date(r.at).toLocaleDateString('en-CA', { timeZone: 'America/Cuiaba' }) === today).length;

  const openJobForm = (jid: string | null) => {
    const j = jid ? coJobs.find(x => x.id === jid) : null;
    setEditJobId(jid);
    setJfTitle(j ? j.title : ''); setJfCat(j ? j.cat : CATS[0].id);
    setJfCity(j ? j.city : MT_CITIES[0]); setJfType(j ? j.pt : 'monthly');
    setJfVal(j ? String(j.pv) : ''); setJfDesc(j ? j.desc || '' : '');
    setJfAlert(''); setJfOpen(true);
  };

  const saveJob = async () => {
    if (!jfTitle.trim() || !jfCat || !jfCity || isNaN(parseFloat(jfVal))) { setJfAlert('Preencha título, categoria, cidade e valor.'); return; }
    const jobData = {
      id: editJobId, title: jfTitle.trim(), cat: jfCat, city: jfCity,
      pt: jfType, pv: parseFloat(jfVal), desc: jfDesc.trim() || '',
      status: 'active', co: coProfile?.name || 'Empresa', uid: user!.id,
    };
    const newId = await saveJobToDB(jobData);
    if (editJobId) {
      setCoJobs(coJobs.map(j => j.id === editJobId ? { ...j, ...jobData } : j));
      // Notify candidates about the job update
      supabase.functions.invoke('notify-job-update', {
        body: { job_id: editJobId, changes: 'dados da vaga atualizados' },
      }).catch(console.error);
    } else if (newId) {
      setCoJobs([...coJobs, { ...jobData, id: newId }]);
    }
    setJfOpen(false);
  };

  const toggleJob = async (jid: string) => {
    const j = coJobs.find(x => x.id === jid);
    if (!j) return;
    const newStatus = j.status === 'active' ? 'paused' : 'active';
    await saveJobToDB({ ...j, status: newStatus });
    setCoJobs(coJobs.map(x => x.id === jid ? { ...x, status: newStatus } : x));
  };

  const delJob = async (jid: string) => {
    if (!confirm('Excluir esta vaga permanentemente?')) return;
    await deleteJobFromDB(jid);
    setCoJobs(coJobs.filter(j => j.id !== jid));
  };

  const updRef = async (rid: string, status: string) => {
    const r = coRefs.find(x => x.id === rid);
    if (!r) return;
    const j = coJobs.find(x => x.id === r.jid);
    // Persist to DB
    await supabase.from('referrals').update({ status }).eq('id', rid);
    await supabase.from('audit_log').insert({
      referral_id: rid, old_status: r.status, new_status: status, user_id: user!.id,
    });
    setCoRefs(coRefs.map(x => x.id === rid ? { ...x, status } : x));
    setCoAudit([...coAudit, { id: 'a_' + Date.now(), rid, old: r.status, nw: status, at: new Date().toISOString() }]);
    // Notify candidate about status change via push
    supabase.functions.invoke('notify-status-change', {
      body: {
        referral_id: rid,
        old_status: r.status,
        new_status: status,
        job_title: j?.title || '',
      },
    }).catch(console.error);
  };

  const saveCoProfile = async () => {
    if (!coName.trim() || !coCity) { setAlert({ type: 'a-err', msg: 'Preencha nome e cidade.' }); return; }
    const newProfile = { name: coName.trim(), city: coCity, wa: coWa.replace(/\D/g, '') };
    setCoProfile(newProfile);
    await saveProfileToDB({ name: newProfile.name, wa: newProfile.wa, city: newProfile.city, pt: 'monthly', pv: 0 });
    setAlert({ type: 'a-ok', msg: '✅ Perfil salvo!' });
    setTimeout(() => setAlert(null), 4000);
  };

  const cnt: Record<string, number> = {};
  coRefs.forEach(r => { cnt[r.jid] = (cnt[r.jid] || 0) + 1; });

  return (
    <div className="wrap">
      <div className="dash">
        <aside className="sidebar">
          <div className="sb-lbl">Empresa</div>
          <div className="sb-nav">
            {['dash', 'profile', 'contacts', 'jobs', 'auto-apply', 'candidates', 'referrals', 'audit', 'notifs'].map(t => {
              const icons: Record<string, string> = { dash: '📊', profile: '🏢', contacts: '👥', jobs: '📋', 'auto-apply': '🤖', candidates: '⭐', referrals: '📨', audit: '🔍', notifs: '🔔' };
              const labels: Record<string, string> = { dash: 'Dashboard', profile: 'Perfil', contacts: 'Contatos RH', jobs: 'Minhas Vagas', 'auto-apply': 'Auto Apply', candidates: 'Candidatos', referrals: 'Encaminhamentos', audit: 'Auditoria', notifs: 'Notificações' };
              return <button key={t} className={`sb-item ${tab === t ? 'on' : ''}`} onClick={() => setTab(t)}><span className="sb-icon">{icons[t]}</span>{labels[t]}</button>;
            })}
            <div className="sb-div" />
            <Link to="/anunciar" className="sb-item"><span className="sb-icon">📣</span>Anunciar</Link>
            <button className="sb-item" onClick={async () => { await signOut(); navigate('/'); }}><span className="sb-icon">🚪</span>Sair</button>
          </div>
          <SidebarAd />
        </aside>
        <main className="main">
          <PullToRefresh onRefresh={refreshData}>
          <MobileTabs
            tabs={[
              { id: 'dash', icon: '📊', label: 'Dashboard' },
              { id: 'profile', icon: '🏢', label: 'Perfil' },
              { id: 'contacts', icon: '👥', label: 'RH' },
              { id: 'jobs', icon: '📋', label: 'Vagas' },
              { id: 'auto-apply', icon: '🤖', label: 'Auto' },
              { id: 'candidates', icon: '⭐', label: 'Candidatos' },
              { id: 'referrals', icon: '📨', label: 'Encam.' },
              { id: 'audit', icon: '🔍', label: 'Audit' },
              { id: 'notifs', icon: '🔔', label: 'Avisos', badge: unreadCount || undefined },
            ]}
            active={tab}
            onChange={setTab}
          />
          <div key={tab} className="mob-content-enter">
          {tab === 'dash' && (
            <>
              {dataLoading ? <SkeletonGrid count={4} type="stat" /> : (
              <div className="stats">
                <div className="stat blue"><div className="stat-n">{activeJobs}</div><div className="stat-l">Vagas ativas</div></div>
                <div className="stat"><div className="stat-n">{pausedJobs}</div><div className="stat-l">Pausadas</div></div>
                <div className="stat"><div className="stat-n">{coRefs.length}</div><div className="stat-l">Encaminhamentos</div></div>
                <div className="stat green"><div className="stat-n">{todayRefs}</div><div className="stat-l">Hoje</div></div>
              </div>
              )}
              <div style={{ marginBottom: 16 }}>
                <button className="btn-p" style={{ fontSize: 15, padding: '12px 24px' }} onClick={() => { setTab('jobs'); setTimeout(() => openJobForm(null), 100); }}>
                  + Publicar nova vaga
                </button>
              </div>
              <div className="card">
                <div className="card-t">Top vagas por encaminhamentos</div>
                {dataLoading ? <SkeletonGrid count={3} type="list" /> : (
                !Object.keys(cnt).length ? <p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Sem dados ainda.</p> :
                  Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([jid, n]) => {
                    const j = coJobs.find(x => x.id === jid);
                    return <div key={jid} className="li"><div className="li-t">{j ? j.title : jid}</div><span className="badge b-blue">{n} enc.</span></div>;
                  })
                )}
              </div>
            </>
          )}
          {tab === 'profile' && (
            <div className="card">
              <div className="card-t">Perfil da empresa</div>
              {alert && <div className={`alert ${alert.type}`}>{alert.msg}</div>}
              <AvatarUpload userId={user!.id} currentUrl={avatarUrl} onUploaded={setAvatarUrl} />
              <div className="fgrid">
                <div className="fg fc"><label className="fl">Nome da empresa *</label><input className="fi" value={coName} onChange={e => setCoName(e.target.value)} placeholder="Empresa Ltda." /></div>
                <div className="fg"><label className="fl">WhatsApp</label><input className="fi" value={coWa} onChange={e => setCoWa(e.target.value)} placeholder="66999999999" /></div>
                <div className="fg"><label className="fl">Cidade (MT)</label>
                  <select className="fi" value={coCity} onChange={e => setCoCity(e.target.value)}>{MT_CITIES.map(c => <option key={c}>{c}</option>)}</select>
                </div>
              </div>
              <button className="btn-p" onClick={saveCoProfile}>Salvar perfil</button>
            </div>
          )}
          {tab === 'contacts' && (
            <>
              <div className="card">
                <div className="card-t">RH Principal <span className="badge b-blue" style={{ verticalAlign: 'middle' }}>Obrigatório</span></div>
                {coAlert && <div className={`alert ${coAlert.type}`}>{coAlert.msg}</div>}
                <div className="fgrid">
                  <div className="fg"><label className="fl">Nome</label><input className="fi" value={pName} onChange={e => setPName(e.target.value)} placeholder="Maria RH" /></div>
                  <div className="fg"><label className="fl">WhatsApp</label><input className="fi" value={pWa} onChange={e => setPWa(e.target.value)} placeholder="66999999999" /></div>
                </div>
                <button className="btn-p" onClick={async () => {
                  const cleanWa = pWa.replace(/\D/g, '');
                  if (!pName.trim() || !cleanWa) { setCoAlert({ type: 'a-err', msg: 'Nome e WhatsApp são obrigatórios.' }); return; }
                  // Persist to DB
                  const existing = coContacts.p;
                  if (existing?.id && !existing.id.startsWith('cp_')) {
                    await supabase.from('company_contacts').update({ name: pName.trim(), whatsapp: cleanWa }).eq('id', existing.id);
                  } else {
                    await supabase.from('company_contacts').insert({ user_id: user!.id, contact_type: 'primary', name: pName.trim(), whatsapp: cleanWa });
                  }
                  setCoContacts({ ...coContacts, p: { id: existing?.id || 'cp_' + Date.now(), name: pName.trim(), wa: cleanWa } });
                  setCoAlert({ type: 'a-ok', msg: '✅ RH principal salvo!' });
                  setTimeout(() => setCoAlert(null), 4000);
                }}>Salvar RH principal</button>
              </div>
              <div className="card">
                <div className="card-t">RH Alternativo <span className="badge b-gray" style={{ verticalAlign: 'middle' }}>Opcional</span></div>
                <div className="fgrid">
                  <div className="fg"><label className="fl">Nome</label><input className="fi" value={sName} onChange={e => setSName(e.target.value)} placeholder="João RH" /></div>
                  <div className="fg"><label className="fl">WhatsApp</label><input className="fi" value={sWa} onChange={e => setSWa(e.target.value)} placeholder="66999999999" /></div>
                </div>
                <button className="btn-sm" onClick={async () => {
                  const cleanWa = sWa.replace(/\D/g, '');
                  if (!sName.trim() && !cleanWa) { setCoContacts({ ...coContacts, s: null }); return; }
                  const existing = coContacts.s;
                  if (existing?.id && !existing.id.startsWith('cs_')) {
                    await supabase.from('company_contacts').update({ name: sName.trim(), whatsapp: cleanWa }).eq('id', existing.id);
                  } else {
                    await supabase.from('company_contacts').insert({ user_id: user!.id, contact_type: 'secondary', name: sName.trim(), whatsapp: cleanWa });
                  }
                  setCoContacts({ ...coContacts, s: { id: existing?.id || 'cs_' + Date.now(), name: sName.trim(), wa: cleanWa } });
                  setCoAlert({ type: 'a-ok', msg: '✅ RH alternativo salvo!' });
                }}>Salvar alternativo</button>
              </div>
            </>
          )}
          {tab === 'jobs' && (
            <>
              <div className="card-h">
                <div className="card-t" style={{ margin: 0 }}>Minhas vagas</div>
                <button className="btn-p" style={{ fontSize: 14, padding: '9px 16px' }} onClick={() => openJobForm(null)}>+ Nova vaga</button>
              </div>
              {!coJobs.length ? <div className="card"><p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Nenhuma vaga cadastrada.</p></div> :
                coJobs.map(j => (
                  <div key={j.id} className="li">
                    <div>
                      <div className="li-t">{j.title}</div>
                      <div className="li-s">{j.city} · {catN(j.cat)} · {payL(j.pt)} {brl(j.pv)}</div>
                      <div style={{ marginTop: 5 }}>{j.status === 'active' ? <span className="badge b-green">● Ativa</span> : <span className="badge b-amber">● Pausada</span>}</div>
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
          {tab === 'auto-apply' && (
            <div className="card">
              <div className="card-t">🤖 Engine de Auto Aplicação (Matching)</div>
              <p className="pd mb-4 text-sm">Candidatos pré-qualificados pela AI para suas vagas ativas.</p>
              <div className="stats" style={{ gridTemplateColumns: 'repeat(2,1fr)' }}>
                <div className="stat blue"><div className="stat-n">12</div><div className="stat-l">Matches novos</div></div>
                <div className="stat green"><div className="stat-n">92%</div><div className="stat-l">Score médio</div></div>
              </div>
              <div className="div" />
              <div className="li">
                <div>
                  <div className="li-t">Carlos Mendes</div>
                  <div className="li-s">Score: 0.96 · Inglês Avançado · Visto H-2A prévio.</div>
                  <div className="li-s">Vaga: Trabalhador Agrícola (H-2A)</div>
                </div>
                <button className="btn-sm ok">Ver Perfil</button>
              </div>
              <div className="li">
                <div>
                  <div className="li-t">Ana Beatriz</div>
                  <div className="li-s">Score: 0.89 · Experiência em Housekeeping · Disponibilidade imediata.</div>
                  <div className="li-s">Vaga: Auxiliar de Limpeza (H-2B)</div>
                </div>
                <button className="btn-sm ok">Ver Perfil</button>
              </div>
            </div>
          )}
          {tab === 'candidates' && (
            <div>
              <div className="card-h"><div className="card-t" style={{ margin: 0 }}>⭐ Candidatos interessados</div></div>
              {cfg.profileVisibility === 'paid' ? (
                <div className="card" style={{ textAlign: 'center', padding: '40px 20px' }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>🔒</div>
                  <h3 style={{ fontFamily: 'var(--fd)', fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Recurso pago</h3>
                  <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', maxWidth: 400, margin: '0 auto' }}>
                    A visualização de perfis de candidatos é um recurso pago. Entre em contato com o suporte para ativar.
                  </p>
                  <a href={`mailto:${cfg.support}`} className="btn-p" style={{ marginTop: 16, display: 'inline-block' }}>Entrar em contato</a>
                </div>
              ) : (
                <>
                  <p style={{ fontSize: 13, color: 'hsl(var(--ink3))', marginBottom: 12 }}>
                    Veja candidatos que publicaram seus interesses de vaga na plataforma.
                  </p>
                  {!candidateInterests.length ? (
                    <div className="card"><p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Nenhum candidato publicou interesses ainda.</p></div>
                  ) : candidateInterests.filter(i => i.status === 'active').map(i => (
                    <div key={i.id} className="li">
                      <div>
                        <div className="li-t">{catN(i.cat)}</div>
                        <div className="li-s">{i.city} · {payL(i.pt)} {brl(i.pv)}</div>
                        {i.desc && <div className="li-s" style={{ marginTop: 4 }}>{i.desc}</div>}
                        <div className="li-s" style={{ fontSize: 11, marginTop: 4 }}>Publicado: {new Date(i.created).toLocaleDateString('pt-BR')}</div>
                      </div>
                      <span className="badge b-green">Disponível</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}
          {tab === 'referrals' && (
            <>
              <div className="card-h"><div className="card-t" style={{ margin: 0 }}>Encaminhamentos recebidos</div></div>
              {!coRefs.length ? <div className="card"><p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Nenhum encaminhamento recebido.</p></div> :
                [...coRefs].reverse().map(r => {
                  const j = coJobs.find(x => x.id === r.jid);
                  const [bc, bl] = sBadgeData(r.status);
                  return (
                    <div key={r.id} className="li">
                      <div>
                        <div className="li-t">Protocolo {r.prot}</div>
                        <div className="li-s">Vaga: {j ? j.title : r.jid} · RH: {r.rh}</div>
                        <div className="li-s">{new Date(r.at).toLocaleString('pt-BR')}</div>
                        <div style={{ marginTop: 5 }}><span className={`badge ${bc}`}>{bl}</span></div>
                      </div>
                      <div className="li-acts" style={{ flexDirection: 'column', alignItems: 'flex-end' }}>
                        <button className="btn-sm" onClick={() => updRef(r.id, 'sent')}>Enviado</button>
                        <button className="btn-sm ok" onClick={() => updRef(r.id, 'attended')}>Atendido</button>
                        <button className="btn-sm" onClick={() => updRef(r.id, 'closed')}>Encerrado</button>
                      </div>
                    </div>
                  );
                })}
            </>
          )}
          {tab === 'notifs' && <NotificationSettings />}
          {tab === 'audit' && (
            <div className="card">
              <div className="card-t">Auditoria de alterações de status</div>
              {!coAudit.length ? <p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Sem registros de auditoria.</p> :
                [...coAudit].reverse().slice(0, 50).map(a => {
                  const [oc, ol] = sBadgeData(a.old);
                  const [nc, nl] = sBadgeData(a.nw);
                  return (
                    <div key={a.id} className="li">
                      <div><div className="li-t" style={{ fontFamily: 'monospace', fontSize: 12 }}>{a.rid}</div><div className="li-s">{new Date(a.at).toLocaleString('pt-BR')}</div></div>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><span className={`badge ${oc}`}>{ol}</span> <span style={{ color: 'hsl(var(--ink4))' }}>→</span> <span className={`badge ${nc}`}>{nl}</span></div>
                    </div>
                  );
                })}
            </div>
          )}
          </div>
          </PullToRefresh>
        </main>
      </div>
      {jfOpen && (
        <div className="ov open" onClick={e => { if (e.target === e.currentTarget) setJfOpen(false); }}>
          <div className="modal">
            <button className="modal-x" onClick={() => setJfOpen(false)}>×</button>
            <h3 style={{ fontFamily: 'var(--fd)', fontSize: 20, fontWeight: 800, marginBottom: 14 }}>{editJobId ? 'Editar vaga' : 'Nova vaga'}</h3>
            {jfAlert && <div className="alert a-err">{jfAlert}</div>}
            <div className="fg"><label className="fl">Título *</label><input className="fi" value={jfTitle} onChange={e => setJfTitle(e.target.value)} placeholder="Ex.: Auxiliar de Produção" /></div>
            <div className="fgrid">
              <div className="fg"><label className="fl">Categoria</label><select className="fi" value={jfCat} onChange={e => setJfCat(e.target.value)}>{CATS.map(c => <option key={c.id} value={c.id}>{c.n}</option>)}</select></div>
              <div className="fg"><label className="fl">Cidade</label><select className="fi" value={jfCity} onChange={e => setJfCity(e.target.value)}>{MT_CITIES.map(c => <option key={c}>{c}</option>)}</select></div>
              <div className="fg"><label className="fl">Modalidade</label>
                <select className="fi" value={jfType} onChange={e => setJfType(e.target.value)}>
                  <option value="hourly">Por hora</option>
                  <option value="daily">Diária</option>
                  <option value="weekly">Semanal</option>
                  <option value="biweekly">Quinzena</option>
                  <option value="monthly">Mensal</option>
                  <option value="project">Empreitada</option>
                </select>
              </div>
              <div className="fg"><label className="fl">Valor (R$) *</label><input className="fi" value={jfVal} onChange={e => setJfVal(e.target.value)} type="number" step="0.01" /></div>
              <div className="fg fc"><label className="fl">Descrição</label><textarea className="fi" value={jfDesc} onChange={e => setJfDesc(e.target.value)} rows={3} placeholder="Descreva a vaga…" /></div>
            </div>
            <button className="btn-block" onClick={saveJob}>Salvar vaga</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyDashboard;
